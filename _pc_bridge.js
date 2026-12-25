/*
 * 白云奇门 PC 兼容层
 *
 * 业务页面是离线的 HTML/JS。本文件补齐 Chromium 中不存在的 uex* 接口：
 * 窗口栈、页面脚本调用、文件读取和平台信息。九宫排盘、盘面算法、文案与
 * 版式由各业务页面自己执行。
 */
(function () {
  'use strict';

  if (window.__ypPcBridge) return;
  window.__ypPcBridge = '1.0.0';

  // 穿壬页来自更老的 NS Basic/App Studio，启动时会给 applicationCache
  // 挂事件；该 API 已被现代 Chromium 删除，补空壳即可继续初始化。
  if (!window.applicationCache) {
    window.applicationCache = {
      status: 0,
      addEventListener: function () {},
      removeEventListener: function () {},
      swapCache: function () {},
      update: function () {}
    };
  }

  // 穿壬模块来自 WebSQL 时代，记录表只有 baiyun_records 一张。Chromium 已移除
  // openDatabase，这里用 localStorage 实现它实际调用到的几条 SQL，
  // 让“记录/复盘/删除/修改”能继续工作。
  if (typeof window.openDatabase !== 'function') {
    window.openDatabase = function (name) {
      var storageKey = 'BY_WEBSQL_' + String(name || 'default') + '_baiyun_records';
      function loadRows() {
        try {
          var parsed = JSON.parse(window.localStorage.getItem(storageKey) || '[]');
          return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
          return [];
        }
      }
      function storeRows(rows) {
        originalSetItem.call(window.localStorage, storageKey, JSON.stringify(rows));
      }
      function makeResult(rows) {
        return {
          rows: {
            length: rows.length,
            item: function (index) { return rows[index]; }
          },
          rowsAffected: rows.length,
          insertId: 0
        };
      }
      function runTransaction(callback) {
        var tx = {
          executeSql: function (sql, args, success, failure) {
            try {
              var statement = String(sql).replace(/\s+/g, ' ').trim().toLowerCase();
              var rows = loadRows();
              var result = makeResult([]);
              args = Array.isArray(args) ? args : [];
              if (statement.indexOf('create table') === 0) {
                if (window.localStorage.getItem(storageKey) === null) storeRows([]);
                result = makeResult(rows);
              } else if (statement.indexOf('drop table') === 0) {
                storeRows([]);
                result = makeResult([]);
              } else if (statement.indexOf('insert into baiyun_records') === 0) {
                rows.push({ sy: args[0], sj: args[1], ld: args[2], key: args[3] });
                storeRows(rows);
                result = makeResult(rows);
                result.rowsAffected = 1;
              } else if (statement.indexOf('select * from baiyun_records') === 0) {
                result = makeResult(rows);
              } else if (statement.indexOf('delete from baiyun_records where key') === 0) {
                var kept = rows.filter(function (row) { return row.key !== args[0]; });
                result = makeResult(kept);
                result.rowsAffected = rows.length - kept.length;
                storeRows(kept);
              } else if (statement.indexOf('update baiyun_records set') === 0) {
                var changed = 0;
                rows.forEach(function (row) {
                  if (row.key === args[3]) {
                    row.sy = args[0];
                    row.sj = args[1];
                    row.ld = args[2];
                    changed++;
                  }
                });
                storeRows(rows);
                result = makeResult(rows);
                result.rowsAffected = changed;
              } else {
                throw new Error('不支持的 WebSQL 语句: ' + sql);
              }
              if (typeof success === 'function') success(tx, result);
            } catch (error) {
              if (typeof failure === 'function') failure(tx, error);
              else console.error('[YP-PC] WebSQL:', error);
            }
          }
        };
        setTimeout(function () {
          try { callback(tx); } catch (error) { console.error('[YP-PC] WebSQL transaction:', error); }
        }, 0);
      }
      return {
        transaction: runTransaction,
        readTransaction: runTransaction,
        changeVersion: function (oldVersion, newVersion, callback) {
          if (typeof callback === 'function') setTimeout(callback, 0);
        }
      };
    };
  }

  // zy_control.js 在 navigator.platform === 'Win32' 时会在 DOM 解析前调用
  // 初始化回调。Android WebView 不会走这个分支，PC 端需要模拟同样条件，
  // 再由 load 事件统一触发 uexOnload。
  try {
    Object.defineProperty(window.navigator, 'platform', {
      configurable: true,
      get: function () { return 'Linux armv8l'; }
    });
  } catch (e) {}

  var doc = window.document;
  var isTop = window === window.top;
  var consoleLog = function () {
    try {
      var args = Array.prototype.slice.call(arguments);
      args.unshift('[YP-PC]');
      console.log.apply(console, args);
    } catch (e) {}
  };

  var TAB_PAGES = {
    'index.html': true,
    'zhai.html': true,
    'zhai2.html': true,
    'name.html': true,
    'chd.html': true,
    'savepan.html': true
  };

  var originalSetItem = Storage.prototype.setItem;
  var originalRemoveItem = Storage.prototype.removeItem;
  var localBackendUrl = '';
  try {
    var topLocation = window.top.location;
    if (location.protocol === 'http:' && /^(127\.0\.0\.1|localhost)$/.test(topLocation.hostname) &&
        /^\/(?:index\.html)?$/.test(topLocation.pathname)) {
      // 只有 Electron 内置的本机根路径服务才带后台；GitHub Pages 等静态托管不请求 API。
      localBackendUrl = '/api/records';
    }
  } catch (ignore) {}

  function pagePath(url) {
    try {
      var parsed = new URL(String(url), window.location.href);
      var path = decodeURIComponent(parsed.pathname).replace(/^\/+/, '');
      return path.substring(path.lastIndexOf('/') + 1);
    } catch (e) {
      var fallback = String(url).split('?')[0].split('#')[0].replace(/^\.?\//, '');
      return fallback.substring(fallback.lastIndexOf('/') + 1);
    }
  }

  function mirrorRecord(action, key) {
    if (!localBackendUrl) return;
    if (String(key).indexOf('KELI_RECORD_') !== 0) return;
    var payload = { action: action, key: key };
    if (action === 'set') payload.value = window.localStorage.getItem(key);
    try {
      fetch(localBackendUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }

  // 原应用把记录存放在 localStorage。PC 版保持这一行为，同时给自带后台
  // 做一份镜像；镜像失败时原保存功能不受影响。
  Storage.prototype.setItem = function (key, value) {
    var result = originalSetItem.call(this, key, value);
    if (this === window.localStorage) mirrorRecord('set', key);
    return result;
  };

  Storage.prototype.removeItem = function (key) {
    var result = originalRemoveItem.call(this, key);
    if (this === window.localStorage) mirrorRecord('delete', key);
    return result;
  };

  var state = null;

  if (isTop) {
    state = {
      tab: null,
      overlays: [],
      nextZ: 9100,
      tabZ: 9000
    };
    window.__ypPcState = state;

    var style = doc.createElement('style');
    style.id = 'yp-pc-bridge-style';
    style.textContent = [
      '.yp-pc-frame {',
      '  position: fixed !important;',
      '  inset: 0 !important;',
      '  width: 100vw !important;',
      '  height: 100vh !important;',
      '  border: 0 !important;',
      '  margin: 0 !important;',
      '  padding: 0 !important;',
      '  background: #fff !important;',
      '  display: block !important;',
      '  box-shadow: none !important;',
      '}'
    ].join('\n');
    (doc.head || doc.documentElement).appendChild(style);

    var makeFrame = function (url, name, role) {
      var frame = doc.createElement('iframe');
      frame.className = 'yp-pc-frame';
      frame.setAttribute('allowfullscreen', '');
      frame.dataset.ypRole = role;
      frame.dataset.ypName = name || '';
      frame.title = name || role;
      frame.style.zIndex = String(role === 'tab' ? state.tabZ : state.nextZ++);
      frame.src = url;
      (doc.body || doc.documentElement).appendChild(frame);
      return frame;
    };

    var removeFrame = function (frame) {
      try { frame.src = 'about:blank'; } catch (e) {}
      if (frame.parentNode) frame.parentNode.removeChild(frame);
    };

    var closeContentOverlays = function () {
      var removed = state.overlays.splice(0);
      for (var i = removed.length - 1; i >= 0; i--) removeFrame(removed[i]);
    };

    var closeTab = function () {
      closeContentOverlays();
      if (state.tab) {
        var frame = state.tab;
        state.tab = null;
        removeFrame(frame);
      }
    };

    var switchTab = function (url, name) {
      closeContentOverlays();
      var path = pagePath(url);
      if (path === 'index.html') {
        closeTab();
        return;
      }
      if (!state.tab) {
        state.tab = makeFrame(url, name, 'tab');
      } else {
        state.tab.dataset.ypName = name || '';
        state.tab.src = url;
      }
    };

    window.__ypPcOpen = function (sourceWindow, name, url, target) {
      var path = pagePath(url || target);
      if (!url && target) url = target;
      if (!url) return;
      if (TAB_PAGES[path]) {
        switchTab(url, name);
        return;
      }
      var frame = makeFrame(url, name, 'overlay');
      state.overlays.push(frame);
    };

    window.__ypPcClose = function (sourceWindow) {
      var frame = sourceWindow && sourceWindow.frameElement;
      if (!frame) return;
      if (frame === state.tab) {
        closeTab();
        return;
      }
      var index = state.overlays.indexOf(frame);
      if (index === -1) {
        removeFrame(frame);
        return;
      }
      var removed = state.overlays.splice(index);
      for (var i = removed.length - 1; i >= 0; i--) removeFrame(removed[i]);
    };

    window.__ypPcEvaluateScript = function (sourceWindow, windowName, script) {
      if (!windowName) {
        try { sourceWindow.eval(String(script)); } catch (e) { console.error('[YP-PC] evaluateScript:', e); }
        return;
      }
      var candidates = [];
      if (state.tab) candidates.push(state.tab);
      candidates = candidates.concat(state.overlays.slice().reverse());
      for (var i = 0; i < candidates.length; i++) {
        if (candidates[i].dataset.ypName === windowName) {
          try { candidates[i].contentWindow.eval(String(script)); } catch (e) { console.error('[YP-PC] evaluateScript:', e); }
          return;
        }
      }
    };

    window.__ypPcLoadExternal = function (url) {
      if (!/^https?:\/\//i.test(String(url))) return;
      try { window.open(url, '_blank', 'noopener,noreferrer'); } catch (e) {}
    };

    // 如果 localStorage 被清理，从本地后台镜像恢复原应用的记录键。
    // 已有本地记录优先，不覆盖用户刚刚保存的内容。
    window.addEventListener('load', function () {
      if (!localBackendUrl) return;
      setTimeout(function () {
        try {
          fetch(localBackendUrl, { cache: 'no-store' })
            .then(function (response) { return response.ok ? response.json() : null; })
            .then(function (data) {
              if (!data || !data.records) return;
              Object.keys(data.records).forEach(function (key) {
                if (key.indexOf('KELI_RECORD_') !== 0) return;
                if (window.localStorage.getItem(key) === null) {
                  originalSetItem.call(window.localStorage, key, data.records[key].value);
                }
              });
            })
            .catch(function () {});
        } catch (e) {}
      }, 50);
    }, { once: true });
  }

  var fileTexts = {};

  var fileMgr = {
    cbOpenFile: null,
    cbReadFile: null,
    openFile: function (opId, mode, filePath) {
      var input = doc.createElement('input');
      input.type = 'file';
      input.accept = '.txt,.html,.json,text/plain';
      input.style.display = 'none';
      input.onchange = function () {
        var file = input.files && input.files[0];
        if (!file) {
          input.remove();
          return;
        }
        var reader = new FileReader();
        reader.onload = function () {
          fileTexts[opId] = String(reader.result || '');
          if (typeof fileMgr.cbOpenFile === 'function') fileMgr.cbOpenFile(opId, 0, filePath || file.name);
        };
        reader.readAsText(file);
        input.remove();
      };
      doc.body.appendChild(input);
      input.click();
    },
    readFile: function (opId) {
      var text = fileTexts[opId];
      if (typeof text === 'undefined') {
        if (typeof fileMgr.cbReadFile === 'function') fileMgr.cbReadFile(opId, 2, '');
        return;
      }
      if (typeof fileMgr.cbReadFile === 'function') fileMgr.cbReadFile(opId, 0, text);
    },
    closeFile: function (opId) { delete fileTexts[opId]; }
  };

  window.uexFileMgr = fileMgr;

  var windowApi = {
    open: function (name, dataType, url, target) {
      var finalUrl = url || target;
      if (!finalUrl) return;
      if (isTop) {
        window.__ypPcOpen(window, name, finalUrl);
      } else {
        window.top.__ypPcOpen(window, name, finalUrl);
      }
    },
    evaluateScript: function (windowName, frameName, script) {
      if (isTop) {
        window.__ypPcEvaluateScript(window, windowName, script);
      } else {
        window.top.__ypPcEvaluateScript(window, windowName, script);
      }
    },
    close: function () {
      if (!isTop && window.top && window.top.__ypPcClose) window.top.__ypPcClose(window);
    },
    // 原页头/页脚在 APICloud 中会被搬到兄弟 WebView；PC 浏览器直接保留
    // 在原文档流里即可，保留这两个接口为空操作。
    openSlibing: function () {},
    showSlibing: function () {},
    hiddenBounceView: function () {},
    setBounce: function () {},
    closeToast: function () {},
    toast: function (type, duration, message) {
      if (message) consoleLog(message);
    },
    setWindowHidden: function () {}
  };

  window.uexWindow = windowApi;

  window.uexWidget = {
    loadApp: function (url) {
      if (isTop) {
        window.__ypPcLoadExternal(url);
      } else if (window.top && window.top.__ypPcLoadExternal) {
        window.top.__ypPcLoadExternal(url);
      }
    },
    finishWidget: function () {
      if (isTop) { /* 浏览器里保留“返回”语义，不关闭整个窗口。 */ }
    }
  };

  window.uexWidgetOne = {
    cbGetPlatform: null,
    getPlatform: function () {
      var callback = window.uexWidgetOne.cbGetPlatform;
      if (typeof callback === 'function') setTimeout(function () { callback(0, 1, 1); }, 0);
    }
  };

  window.uexDevice = {
    vibrate: function () {},
    cancelVibrate: function () {},
    getInfo: function () {}
  };

  window.uexLog = {
    sendLog: function (message) { consoleLog(message); }
  };

  function fireLegacyOnload() {
    if (window.__ypPcOnloadFired) return;
    window.__ypPcOnloadFired = true;
    if (typeof window.uexOnload === 'function') {
      try {
        window.uexOnload(0);
      } catch (e) {
        console.error('[YP-PC] uexOnload:', e);
      }
    }
  }

  if (doc.readyState === 'complete') {
    setTimeout(fireLegacyOnload, 0);
  } else {
    window.addEventListener('load', function () { setTimeout(fireLegacyOnload, 0); }, { once: true });
  }
})();
