if ('Please use Google Chrome, Apple Safari or another supported browser.') {
    if ((!navigator.vendor) || ((navigator.vendor.indexOf('Apple') === -1) && (navigator.vendor.indexOf('Google') === -1) && (navigator.vendor.indexOf('Research') === -1))) {
        alert('Please use Google Chrome, Apple Safari or another supported browser. (' + navigator.vendor + ')');
    }
}

if (navigator.userAgent.indexOf('iPad') !== -1) {
    var splashscreen = document.createElement('link');
    splashscreen.rel = 'apple-touch-startup-image';
    splashscreen.href = '';
    document.getElementsByTagName('head')[0].appendChild(splashscreen);
}

window.addEventListener('load',function() {
    Form1.style.display = 'block';
    NSB.addProperties(ComboBox1);
    // delete ComboBox2.childNodes[0];
    NSB.addProperties(ComboBox2);
    // delete ComboBox3.childNodes[0];
    NSB.addProperties(ComboBox3);
    // delete ComboBox4.childNodes[0];
    NSB.addProperties(ComboBox4);
    // delete ComboBox5.childNodes[0];
    NSB.addProperties(ComboBox5);
    NSB.addProperties(Label1);
    NSB.addProperties(Label2);
    NSB.addProperties(Label3);
    NSB.addProperties(Label4);
    NSB.addProperties(Label5);
    NSB.addProperties(Label6);
    NSB.addProperties(Button1);
    // delete ComboBox6.childNodes[0];
    NSB.addProperties(ComboBox6);
    // delete ComboBox7.childNodes[0];
    NSB.addProperties(ComboBox7);
    NSB.addProperties(TitleBar1);
    NSB.addProperties(Button2);

    ComboBox1.children[0].options[0].selected=true;
    ComboBox2.children[0].options[0].selected=true;
    ComboBox3.children[0].options[0].selected=true;
    ComboBox4.children[0].options[0].selected=true;
    ComboBox5.children[0].options[0].selected=true;
    newComboBox1.children[0].options[0].selected=true;
    newComboBox2.children[0].options[0].selected=true;
    newComboBox3.children[0].options[0].selected=true;

    // NSB.addProperties(Image1);
    Form1.style.display = 'none';
},false);
NSB.addProperties(Form1);

Button1.onclick = function() {
    savethefunction_rvar = "";
    // if (localStorage.n1b2 != undefined) {
        //bz(y,m,r,t,f,j)
        var y, m, r, t, f, ju;
        y = ComboBox1.childNodes[0].value;
        m = ComboBox2.childNodes[0].value;
        r = ComboBox3.childNodes[0].value;
        t = ComboBox4.childNodes[0].value;
        f = ComboBox5.childNodes[0].value;
        if (ComboBox7.childNodes[0].value == "时家") {
            Label16.innerHTML = bz(y, m, r, t, f, 1);
        } else {
            Label16.innerHTML = bz(y, m, r, t, f, 0);
        }
        if (Math.floor(t) >= 6 && Math.floor(t) <= 18) {
            ComboBox11.children[0].options[0] = new Option("阳贵", "阳贵");
            ComboBox11.children[0].options[1] = new Option("夜贵", "夜贵");
        } else {
            ComboBox11.children[0].options[0] = new Option("夜贵", "夜贵");
            ComboBox11.children[0].options[1] = new Option("阳贵", "阳贵");
        }
        Form1.style.webkitTransitionDuration = "1000ms";
        Form1.style.webkitTransform = "translateX(-" + SysInfo(0) + "px)";
        setTimeout(form3show, 500);
    // } else {
    //     alertWin("白云奇门", "<div style='padding-top:70px;font-size:14px;'>软件未注册，请退出此窗口，点击确认注册</div>", 300, 200);
    // }

    return savethefunction_rvar;
}

TitleBar1.onclick = function(choice) {
    savethefunction_rvar = "";
    //==================================================================
    if (choice == "山向") {
        qd.children[1].checked = False;
        Form1.style.webkitTransitionDuration = "1000ms";
        Form1.style.webkitTransform = "translateX(-" + SysInfo(0) + "px)";
        setTimeout(form7show, 500);
    }
    if (choice == "选项") {
        ne();
        setTimeout(form2show, 100);
    }
    if (choice == "记录") {
        y = ComboBox1.childNodes[0].value;
        m = ComboBox2.childNodes[0].value;
        r = ComboBox3.childNodes[0].value;
        t = ComboBox4.childNodes[0].value;
        f = ComboBox5.childNodes[0].value;

        setTimeout(form6show, 100);
        im1.deleteItem("all");
        show();
    }

    if (choice == "退出") {
        setTimeout(tuichu, 100);
    }
    return savethefunction_rvar;
}

Button2.onclick = function() {
    savethefunction_rvar = "";
    var i;
    //年月日获取
    //获取年============================================================
    for (i = 1; i <= 136; i++) {
        ComboBox1.children[0].options[i] = new Option(i + 1924, i + 1924);
    }
    ComboBox1.children[0].options[0] = new Option(Year(CDATE(new Date())), Year(CDATE(new Date())));
    //获取月============================================================
    for (i = 1; i <= 12; i++) {
        ComboBox2.children[0].options[i] = new Option(i, i);
    }
    ComboBox2.children[0].options[0] = new Option(Month(CDATE(new Date())), Month(CDATE(new Date())));
    //获取日============================================================
    for (i = 1; i <= 31; i++) {
        ComboBox3.children[0].options[i] = new Option(i, i);
    }
    ComboBox3.children[0].options[0] = new Option(Day(CDATE(new Date())), Day(CDATE(new Date())));
    //获取时============================================================
    for (i = 0; i <= 23; i++) {
        ComboBox4.children[0].options[i] = new Option(i, i);
    }
    ComboBox4.children[0].options[0] = new Option(Hour(CDATE(new Date())), Hour(CDATE(new Date())));

    //获取分============================================================
    for (i = 0; i <= 59; i++) {
        ComboBox5.children[0].options[i] = new Option(i, i);
    }
    ComboBox5.children[0].options[0] = new Option(Minute(dateadd("s", 0, new Date())), Minute(dateadd("s", 0, new Date())));
    ComboBox1.children[0].options[0].selected = true;
    ComboBox2.children[0].options[0].selected = true;
    ComboBox3.children[0].options[0].selected = true;
    ComboBox4.children[0].options[0].selected = true;
    ComboBox5.children[0].options[0].selected = true;
    huansuanFn();
    return savethefunction_rvar;
}

window.addEventListener('load',function() {
    Form2.style.display = 'block';
    NSB.addProperties(TitleBar2);
    NSB.addProperties(Label14);
    Text5.ontouchmove = function(e) {
        e.stopPropagation()
    };
    NSB.addProperties(Text5);
    NSB.addProperties(Label15);
    NSB.addProperties(Button5);
    if (false) HTMLview2_ref = new iScroll('HTMLview2_scroller', {
        bounce: false,
        zoom: true
    });
    HTMLview2.refresh = function() {
        setTimeout(HTMLview2_ref.refresh(), 100)
    };
    NSB.addProperties(HTMLview2, HTMLview2_scroller);
    NSB.addProperties(Image4);
    Form2.style.display = 'none';
},false);
NSB.addProperties(Form2);
//Function iMenu1_onclick(choice)
//If choice=0 Then  SetTimeout(form1show,100)
//If choice=1 Then  SetTimeout(form3show,100)
//If choice=2 Then  SetTimeout(form4show,100)
//End Function
TitleBar2.onclick = function(choice) {
    savethefunction_rvar = "";
    if (choice == "返回") {
        setTimeout(form1show, 100);
    }
    return savethefunction_rvar;
}

function n1b3() {
    savethefunction_rvar = "";
    return Hex((Math.floor(localStorage.n) * 20110425) / 998965488);
    return savethefunction_rvar;
}
n1b2e();
Button5.onclick = function() {
    savethefunction_rvar = "";
    var serno, n1b2;
    serno = n1b3();
    if (Text5.value != serno) {
        localStorage.n1b2 = serno;
        alertWin("白云奇门", "<div style='padding-top:70px;font-size:14px;'>注册成功!</div>", 300, 200);
        setTimeout(form1show, 100);
    } else {
        alertWin("白云奇门", "<div style='padding-top:70px;font-size:14px;'>注册失败！</div>", 300, 200);
    }
    return savethefunction_rvar;
}

function n1b2e() {
    if (localStorage.n1b2 != undefined) {
        Text5.value = "注册成功";
        nsbDOMAttr(Button5, 'style.display', "none");
    }
}

HTMLview2.innerHTML = "白云奇门 · 奇门穿壬<br><br><b>品牌：</b>白云礼物<br><br>一份好礼 · 万分心意";

window.addEventListener('load',function() {
    Form3.style.display = 'block';
    NSB.addProperties(TitleBar3);
    NSB.addProperties(Label7);
    NSB.addProperties(Label8);
    NSB.addProperties(Label9);
    delete ComboBox8.childNodes[0];
    NSB.addProperties(ComboBox8);
    delete ComboBox9.childNodes[0];
    NSB.addProperties(ComboBox9);
    delete ComboBox10.childNodes[0];
    NSB.addProperties(ComboBox10);
    NSB.addProperties(Label16);
    NSB.addProperties(Label17);
    NSB.addProperties(Label18);
    delete ComboBox11.childNodes[0];
    NSB.addProperties(ComboBox11);
    // NSB.addProperties(Button8);
    NSB.addProperties(Button14);
    NSB.addProperties(Button15);
    NSB.addProperties(Button16);
    Form3.style.display = 'none';
},false);
NSB.addProperties(Form3);
TitleBar3.onclick = function(choice) {
    Form3.style.webkitTransitionDuration = "1000ms";
    Form3.style.webkitTransform = "translateX(-" + SysInfo(0) + "px)";
    if (choice == "返回") {
        setTimeout(form1show, 500);
    }
    return savethefunction_rvar;
}

var shuxiang, liushijiazi;
shuxiang = "牛虎兔龙蛇马羊猴鸡狗猪";
liushijiazi = "甲戌甲申甲午甲辰甲寅乙丑乙亥乙酉乙未乙巳乙卯丙寅丙子丙戌丙申丙午丙辰丁卯丁丑丁亥丁酉丁未丁巳戊辰戊寅戊子戊戌戊申戊午己巳己卯己丑己亥己酉己未庚午庚辰庚寅庚子庚戌庚申辛未辛巳辛卯辛丑辛亥辛酉壬申壬午壬辰壬寅壬子壬戌癸酉癸未癸巳癸卯癸丑癸亥";

for (i = 1; i <= 11; i++) {
    ComboBox8.children[0].options[0] = new Option("鼠", "鼠");
    ComboBox8.children[0].options[i] = new Option(Mid(shuxiang, i, 1), Mid(shuxiang, i, 1));
}

for (i = 1; i <= 59; i++) {
    ComboBox9.children[0].options[0] = new Option("甲子", "甲子");
    ComboBox9.children[0].options[i] = new Option(Mid(liushijiazi, 2 * i - 1, 2), Mid(liushijiazi, 2 * i - 1, 2));
}

//排列局============================================================
ComboBox10.children[0].options[0] = new Option("男", "男");
ComboBox10.children[0].options[1] = new Option("女", "女");

// Button8.onclick = function() {
//     if (localStorage.n1b2 != undefined) {
//         //bz(y,m,r,t,f,j)
//         var y, m, r, t, f, ju, nn;
//         y = ComboBox1.childNodes[0].value;
//         m = ComboBox2.childNodes[0].value;
//         r = ComboBox3.childNodes[0].value;
//         t = ComboBox4.childNodes[0].value;
//         f = ComboBox5.childNodes[0].value;
//         nn = ComboBox10.childNodes[0].value;
//         if (ComboBox7.childNodes[0].value == "时家") {
//             //HTMLview3.innerHTML=bz(y,m,r,t,f,1)
//             //Label32.innerHTML=bz(y,m,r,t,f,1)
//             HTMLview1.innerHTML = szstr(y, m, r, t, f, nn, 2);

//             setTimeout(form5show, 500);
//         } else {
//             //HTMLview3.innerHTML=bz(y,m,r,t,f,0)
//             HTMLview1.innerHTML = szstr(y, m, r, t, f, nn, 0);
//             //Label32.innerHTML=bz(y,m,r,t,f,0)
//             setTimeout(form5show, 500);
//         }

//     } else {
//         alertWin("白云奇门", "<div style='padding-top:70px;font-size:14px;'>软件未注册，请退出此窗口，点击确认注册</div>", 300, 200);
//     }
//     return savethefunction_rvar;
// }

Button14.onclick = function() {
    var y, m, r, t, f, nm, ys, gr, nn, moshi;
    // if (localStorage.n1b2 != undefined) {
        y = ComboBox1.childNodes[0].value;
        m = ComboBox2.childNodes[0].value;
        r = ComboBox3.childNodes[0].value;
        t = ComboBox4.childNodes[0].value;
        f = ComboBox5.childNodes[0].value;
        nm = ComboBox8.childNodes[0].value;
        ys = ComboBox9.childNodes[0].value;
        nn = ComboBox10.childNodes[0].value;
        gr = ComboBox11.childNodes[0].value;
        moshi = ComboBox7.childNodes[0].value;

        var nzb = createMultiDimArray('12');
        nzb[1] = "子";
        nzb[2] = "丑";
        nzb[3] = "寅";
        nzb[4] = "卯";
        nzb[5] = "辰";
        nzb[6] = "巳";
        nzb[7] = "午";
        nzb[8] = "未";
        nzb[9] = "申";
        nzb[10] = "酉";
        nzb[11] = "戌";
        nzb[12] = "亥";
        var sz;
        sgzs = sgzx(Math.floor(t));
        sz = nzb[sgzs];
        if (ComboBox7.childNodes[0].value == "刻家") {
            sz = Mid(Right(Label16.innerHTML, 2), 1, 1);
        }
        //计算时间=================
        var timestr;
        timestr = Label16.innerHTML;
        //判断状态=================
        var cr, bv;
        cr = 1;
        bv = 1;
        //=========================
        Form3.style.webkitTransitionDuration = "1000ms";
        Form3.style.webkitTransform = "translateX(-" + SysInfo(0) + "px)";
        lrstr(y, m, r, t, f, sz, nm, ys, gr, timestr, nn, moshi, cr, bv);
       
        if (ComboBox7.childNodes[0].value == "时家") {
            //HTMLview3.innerHTML=bz(y,m,r,t,f,1)
            //Label32.innerHTML=bz(y,m,r,t,f,1)
            HTMLview1.innerHTML += szstr(y, m, r, t, f, nn, 2);

            setTimeout(form5show, 500);
        } else {
            //HTMLview3.innerHTML=bz(y,m,r,t,f,0)
            HTMLview1.innerHTML += szstr(y, m, r, t, f, nn, 0);
            //Label32.innerHTML=bz(y,m,r,t,f,0)
            setTimeout(form5show, 500);
        }
         // setTimeout(form5show, 500);
    // } else {
    //     alertWin("白云奇门", "<div style='padding-top:70px;font-size:14px;'>软件未注册，请退出此窗口，点击确认注册</div>", 300, 200);
    // }

    return savethefunction_rvar;
}

Button15.onclick = function() {
    qm2(0);
    setTimeout(form5show, 500);
    return savethefunction_rvar;
}

Button16.onclick = function() {
    var y, m, r, t, f, nm, ys, gr, nn, moshi;
    if (localStorage.n1b2 != undefined) {
        y = ComboBox1.childNodes[0].value;
        m = ComboBox2.childNodes[0].value;
        r = ComboBox3.childNodes[0].value;
        t = ComboBox4.childNodes[0].value;
        f = ComboBox5.childNodes[0].value;
        nm = ComboBox8.childNodes[0].value;
        ys = ComboBox9.childNodes[0].value;
        nn = ComboBox10.childNodes[0].value;
        gr = ComboBox11.childNodes[0].value;
        moshi = ComboBox7.childNodes[0].value;
        var nzb = createMultiDimArray('12');
        nzb[1] = "子";
        nzb[2] = "丑";
        nzb[3] = "寅";
        nzb[4] = "卯";
        nzb[5] = "辰";
        nzb[6] = "巳";
        nzb[7] = "午";
        nzb[8] = "未";
        nzb[9] = "申";
        nzb[10] = "酉";
        nzb[11] = "戌";
        nzb[12] = "亥";
        var sz;
        sgzs = sgzx(Math.floor(t));
        sz = nzb[sgzs];
        if (ComboBox7.childNodes[0].value == "刻家") {
            sz = Mid(Right(Label16.innerHTML, 2), 1, 1);
        }
        //计算时间=================
        var timestr;
        timestr = Label16.innerHTML;
        //判断状态=================
        var cr, bv;
        cr = 0;
        bv = 0;
        //=========================
        Form3.style.webkitTransitionDuration = "1000ms";
        Form3.style.webkitTransform = "translateX(-" + SysInfo(0) + "px)";
        lrstr(y, m, r, t, f, sz, nm, ys, gr, timestr, nn, moshi, cr, bv);
        setTimeout(form5show, 500);
    }
    return savethefunction_rvar;
}

window.addEventListener('load',function() {
    Form4.style.display = 'block';
    NSB.addProperties(TitleBar4);
    if (false) {
        mi1_ref = new iScroll('mi1_scroller', {
            onBeforeScrollStart: function(e) {},
            bounce: true,
            zoom: false
        });
        mi1.height = (0 == 0) ? 10 : 0;
    }
    NSB.addProperties(mi1, mi1_scroller);
    NSB.addProperties(Button11);
    NSB.addProperties(Button12);
    NSB.addProperties(Button13);
    Form4.style.display = 'none';
},false);
NSB.addProperties(Form4);
TitleBar4.onclick = function(choice) {
    if (choice == "返回") {
        setTimeout(form6show, 100);
    }
    if (choice == "修改") {
        localStorage.a = Textarea2.value;
        Textarea2.value = localStorage.a;
        alertWin("白云奇门", "<div style='padding-top:70px;font-size:14px;'>记录修改成功</div>", 300, 200);
        setTimeout(form4show, 100);
    }
    if (choice == "保存") {
        shujv();
        dbstar();
        alertWin("白云奇门", "<div style='padding-top:70px;font-size:14px;'>记录保存成功</div>", 300, 200);
        Textarea2.value = localStorage.a;
        setTimeout(form4show, 100);
    }
    return savethefunction_rvar;
}

function shujv() {
    y = ComboBox1.childNodes[0].value;
    m = ComboBox2.childNodes[0].value;
    r = ComboBox3.childNodes[0].value;
    t = ComboBox4.childNodes[0].value;
    f = ComboBox5.childNodes[0].value;
    j = ComboBox6.childNodes[0].value;
    ju = ComboBox7.childNodes[0].value;
    nm = ComboBox8.childNodes[0].value;
    ys = ComboBox9.childNodes[0].value;
    xb = ComboBox10.childNodes[0].value;
    Text2.value = y + "年" + m + "月" + r + "日" + t + "时" + f + "分　　" + ju;
    Text6.value = nm + ".用神：" + ys;
    Text7.value = xb;
    if (localStorage.a == undefined) {
        localStorage.a = "";
        Textarea2.value = "";
    } else {
        Textarea2.value = localStorage.a;
    }
}

function dbstar() {
    localStorage.a = localStorage.a + "事体：" + Text1.value + '\n' + "时间：" + Text2.value + '\n' + "姓名：" + Text3.value + "　电话：" + Text4.value + '\n' + "年命：" + Text6.value + ".性别：" + Text7.value + '\n' + Textarea1.value + '\n' + "----------------------------------------------" + '\n';
}

function sishu() {
    if (localStorage.pagecount) {
        localStorage.pagecount = Number(localStorage.pagecount) + 1;
    } else {
        localStorage.pagecount = 1;
    }
    return localStorage.pagecount;
}

Button11.onclick = function() {
    im1.deleteItem("all");
    var sy;
    sy = mi1.getValue(4);
    deleted(sy);
    show();
    setTimeout(form6show, 100);
    return savethefunction_rvar;
}

Button12.onclick = function() {
    var a, b, c, d;
    a = mi1.getValue(1);
    b = mi1.getValue(2);
    c = mi1.getValue(3);
    d = mi1.getValue(4);
    UPDATE(a, b, c, d);
    im1.deleteItem("all");
    show();
    setTimeout(form6show, 100);
    return savethefunction_rvar;
}

Button13.onclick = function() {
    var shujv = createMultiDimArray('');
    shujv = mi1.getValue(2);
    ComboBox1.childNodes[0].value = Mid(shujv, 1, 4);
    ComboBox2.childNodes[0].value = nomz(Mid(shujv, 6, 2));
    ComboBox3.childNodes[0].value = nomz(Mid(shujv, 9, 2));
    ComboBox4.childNodes[0].value = nomz(Mid(shujv, 12, 2));
    ComboBox5.childNodes[0].value = nomz(Mid(shujv, 15, 2));
    ComboBox6.childNodes[0].value = Mid(shujv, 18, 2);
    ComboBox7.childNodes[0].value = Mid(shujv, 20, 2);
    setTimeout(form1show, 100);

    return savethefunction_rvar;
}
function nomz(x) {
    if (Mid(x, 1, 1) == "0") {
        savethefunction_rvar = Mid(x, 2, 1);
    } else {
        savethefunction_rvar = x;
    }
    return savethefunction_rvar;
}
//奇门运算函数==================================================
function qm1(l1, l2, l3, l4, l5, l6, l7, l8, l9, l10, l11, l12, aaabs, zhuan, lrsjstr, bv, zhuan) {
    savethefunction_rvar = "";
    var MJu, nga = createMultiDimArray('10'),
    nzb = createMultiDimArray('12');
    nga[1] = "甲";
    nga[2] = "乙";
    nga[3] = "丙";
    nga[4] = "丁";
    nga[5] = "戊";
    nga[6] = "己";
    nga[7] = "庚";
    nga[8] = "辛";
    nga[9] = "壬";
    nga[10] = "癸";
    nzb[1] = "子";
    nzb[2] = "丑";
    nzb[3] = "寅";
    nzb[4] = "卯";
    nzb[5] = "辰";
    nzb[6] = "巳";
    nzb[7] = "午";
    nzb[8] = "未";
    nzb[9] = "申";
    nzb[10] = "酉";
    nzb[11] = "戌";
    nzb[12] = "亥";
    var y, m, mm, r, t, f, ju, bzstr;
    y = ComboBox1.childNodes[0].value;
    m = ComboBox2.childNodes[0].value;
    r = ComboBox3.childNodes[0].value;
    t = ComboBox4.childNodes[0].value;
    f = ComboBox5.childNodes[0].value;
    ju = ComboBox7.childNodes[0].value;
    mu = ComboBox6.childNodes[0].value;
    mm = m;
    //计算年干支----------------------------------------------------------
    //计算年干支==================================================
    var ntstr = createMultiDimArray('2'),
    ngz,
    strdates,
    nriziss;
    var nlyjx;
    ntstr[1] = nstr(_jsCint(y));
    ntstr[2] = tnstr(_jsCint(y));
    strdates = y + "/" + m + "/" + r + " " + bhsz(t) + ":" + bhsz(f);
    nlyjx = CStr(strdates);
    nriziss = nrizis(y, nlyjx, ntstr[1], ntstr[2]);
    var nlyjc, nrizisc, nlyjb, nrizisb;
    nlyjc = datevalue("1/1/" + y);
    nlyjb = datevalue("3/1/" + y);
    nrizisc = nrizis(y, nlyjc, ntstr[1], ntstr[2]);
    nrizisb = nrizis(y, nlyjb, ntstr[1], ntstr[2]);
    //计算年干序数
    gxa = gan(nriziss);
    //计算年地支序数
    zya = zhi(nriziss);
    ngz = nga[gxa] + nzb[zya];
    //修正春节
    var zyc, zyb;
    zyc = zhi(nrizisc);
    zyb = zhi(nrizisb);
    //计算月干支-----------------------------------------------------------
    //计算月干支========================================
    var yueganzis, rgz;
    yueganzis = yueganzi(y, nlyjx, nga[gxa], "顺", ntstr[1], ntstr[2], 1);
    //计算日干支========================================
    var rizisw, rgx, rzy;
    rizisw = rizisba(y, m, r, t);
    rgx = gan(rizisw);
    rzy = zhi(rizisw);
    rgz = nga[rgx] + nzb[rzy];
    //计算时干支========================================
    var sgzs, sgxs;
    var sz, rg, sg, sgz, ksz;
    sgzs = sgzx(Math.floor(t));
    sz = nzb[sgzs];
    ksz = sz;
    rg = nga[rgx];
    sgxs = sgx(rg, sgzs);
    sg = nga[sgxs];
    sgz = sg + sz;
    //计算刻干支----------------------------------------------------------------
    var kestr, kg, kz, kettr, kmo;
    kestr = "";
    kettr = "";
    //刻干支----------------------------------------------------------------
    kmo = "<b>时盘</b>";
    if (ju == "刻家") {
        kestr = kxstr(Math.floor(t), sg, Math.floor(f));
        //获得刻干刻支--------
        kg = Mid(kestr, 1, 1);
        kz = Mid(kestr, 2, 1);
        sgzs = zfs(kz);
        sgxs = tngx(kg);
        sg = kg;
        sz = kz;
        kettr = kestr + "<b>刻</b>";
        kmo = "<b>刻盘</b>";
    }

    //计算农历===========================================
    //公历转化农历并显示农历－－－－－－－－－－－－－－－－－－－－－－－－－
    var cMd, crq, cyq, cMm;
    if (t == 23) {
        cMd = Math.floor(r) + 1;
        if (cMd > 31) {
            cMd = 1;
        }
        if (Math.floor(r) + 1 > 31 && m < 12) {
            cMm = Math.floor(m) + 1;
            if (cMm > 12) {
                cMm = 1;
            }
        } else {
            cMm = m;
        }
        //If r=31 Then cMd=1
        var cnlstr;
        cnlstr = nl(y, cMm, cMd, 1);
        if (Mid(cnlstr, 1, 1) == "闰") {
            cyq = Math.floor(Mid(cnlstr, 2, 2));
            crq = Math.floor(Mid(cnlstr, 5, 2));
        } else {
            cyq = Math.floor(Mid(cnlstr, 1, 2));
            crq = Math.floor(Mid(cnlstr, 4, 2));
        }
    }
    //------------------------------------------------------------------------
    var nlstr, hnlstr;
    nlstr = nl(y, m, r, 1);
    //将农历汉字转化为数字－－－－－－－－－－－－－－－－－－－－－－－－－－
    var nq, yq, rq, sq;
    if (Mid(nlstr, 1, 1) == "闰") {
        yq = Math.floor(Mid(nlstr, 2, 2));
        rq = Math.floor(Mid(nlstr, 5, 2));
    } else {
        yq = Math.floor(Mid(nlstr, 1, 2));
        rq = Math.floor(Mid(nlstr, 4, 2));
    }
    if (t == 23) {
        nlstr = cnlstr;
    } else {
        nlstr = nlstr;
    }
    //要获得每月最大的rq-------------------------------------------
    //-------------------------------------------------------------
    if (Math.floor(t) >= 23) {
        rq = rq + 1;
        if (crq == 1) {
            rq = 1;
            if (yq != "闰") {
                yq = yq + 1;
            } else {
                yq = yq - 1;
            }
        }
    }

    //计算年干支－－－－－－－－－－－－－－－－－－
    var t_gzstr;
    //计算年和时地支序数
    nq = zfs(nzb[zya]);
    //修正每年的年支按春节换=========================
    var nlnstr;
    if (yq == 12) {
        nq = zfs(nzb[zya]);
        nlnstr = nzb[zya];
    } else if (yq == 1) { //当春节先到立春后到
        nq = zfs(nzb[zyb]);
        nlnstr = nzb[zyb];
    } else {
        nlnstr = nzb[zya];
    }
    sq = zfs(ksz);
    //判断节气－－－－－－－－－－－－－－－－－－－－－
    //Dim jqstry
    //计算时旬空－－－－－－－－－－－－－－－－－－－
    var ssxs, ss, xs;
    var xunk, kkk = createMultiDimArray('8'),
    xshou;
    var sgyt;
    //----------------------------------
    ssxs = sgzs - sgxs;
    if (ssxs < 0) {
        ssxs = ssxs + 12;
    } else {
        ssxs = ssxs;
    }
    if (ssxs == 0) {
        ss = sgxs;
        xs = 1;
        xunk = "(戌亥)";
        xshou = "甲子戊";
        kkk[8] = "○";
        sgyt = "戊";
    } else if (ssxs == 10) {
        ss = sgxs + 10;
        xs = 2;
        xunk = "(申酉)";
        xshou = "甲戌己";
        kkk[7] = "○";
        kkk[6] = "○";
        sgyt = "己";
    } else if (ssxs == 8) {
        ss = sgxs + 20;
        xs = 3;
        xunk = "(午未)";
        xshou = "甲申庚";
        kkk[5] = "○";
        kkk[6] = "○";
        sgyt = "庚";
    } else if (ssxs == 6) {
        ss = sgxs + 30;
        xs = 4;
        xunk = "(辰巳)";
        xshou = "甲午辛";
        kkk[4] = "○";
        sgyt = "辛";
    } else if (ssxs == 4) {
        ss = sgxs + 40;
        xs = 5;
        xunk = "(寅卯)";
        xshou = "甲辰壬";
        kkk[3] = "○";
        kkk[2] = "○";
        sgyt = "壬";
    } else {
        ss = sgxs + 50;
        xs = 6;
        xunk = "(子丑)";
        xshou = "甲寅癸";
        kkk[1] = "○";
        kkk[2] = "○";
        sgyt = "癸";
    }
    var v;
    for (v = 1; v <= 8; v++) {
        if (kkk[v] == "○") {
            kkk[v] = "<font color=#33CC33>〇</FONT>";
        } else {
            kkk[v] = "　";
        }
    }
    //计算马星------------------------------------------------------   
    //Dim sgz   
    var ma = createMultiDimArray('4');
    //sgz = Mid(gzstr, 11, 1)   
    if (sz == "申" || sz == "子" || sz == "辰") {
        ma[1] = "马";
        ma[2] = "　";
        ma[3] = "　";
        ma[4] = "　";
    } else if (sz == "巳" || sz == "酉" || sz == "丑") {
        ma[1] = "　";
        ma[2] = "马";
        ma[3] = "　";
        ma[4] = "　";
    } else if (sz == "亥" || sz == "卯" || sz == "未") {
        ma[1] = "　";
        ma[2] = "　";
        ma[3] = "马";
        ma[4] = "　";
    } else {
        ma[1] = "　";
        ma[2] = "　";
        ma[3] = "　";
        ma[4] = "马";
    }
    for (v = 1; v <= 4; v++) {
        if (ma[v] == "马") {
            ma[v] = "<font color='#FFFF00'><span style='background-color: #FF0000;'>马</span></font>";
            break;
        }
    }
    //计算月亮=============================================================================
    var ylstr, b, ty = createMultiDimArray('12'),
    tyjs;
    ylstr = yueliangstr(rq);
    var taiyin;
    taiyinstr = "子丑寅卯辰巳午未申酉戌亥";
    tyjs = zfs(sz) + zfs(ylstr);
    for (b = 1; b <= 12; b++) {
        taiyin = tyjs - b;
        if (taiyin <= 0) {
            taiyin = taiyin + 12;
        } else if (taiyin > 12) {
            taiyin = taiyin - 12;
        } else {
            taiyin = taiyin;
        }
        ty[b] = "<font color=#0000FF>" + Mid(taiyinstr, taiyin, 1) + "</font>";
        // ty[b] ='' ;
    }

    //计算阴阳＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝DATEDIFF("n", Cdate(1/1/1921), nlyjx)
    var jqstr = createMultiDimArray('2'),
    yinyang;
    var jqp = createMultiDimArray('2');
    jqp[2] = CDate(Mid(ntstr[1], 121, 5) + "/" + y + " " + Mid(ntstr[2], 121, 5));
    jqp[1] = CDate(Mid(ntstr[1], 61, 5) + "/" + y + " " + Mid(ntstr[2], 61, 5));

    if (datediff("n", nlyjc, nlyjx) >= datediff("n", nlyjc, jqp[1]) && datediff("n", nlyjc, nlyjx) < datediff("n", nlyjc, jqp[2])) {
        yinyang = "阴";
    } else {
        yinyang = "阳";
    }
    //	 '计算天三门地四户--------------------------------------------------------
    //获得时支------------------------
    //"<font color=#0000FF>休</font>"
    var sihustr;
    sihustr = "建除满平定执破危成收开闭";
    //计算地户------------------------------------------
    var dihu = createMultiDimArray('12');
    var dh;

    for (i = 1; i <= 12; i++) {
        dh = i - zfs(sz) + 1;
        if (dh <= 0) {
            dh = dh + 12;
        } else {
            dh = dh;
        }
        dihu[i] = "<font color=#0000FF>" + Mid(sihustr, dh, 1) + "</font>";
    }
    //计算天门=====================================================
    //获得月将
    var yjstr;
    yjstr = Mid(yjsjsx(y, nlyjx, ntstr[1], ntstr[2]), 1, 1);
    //计算天盘＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    var yjs, yjxs, tps = createMultiDimArray('12');
    yjs = zfs(yjstr);
    yjxs = sgzs - yjs;
    if (yjxs < 1) {
        yjxs = yjxs + 12;
    } else {
        yjxs = yjxs;
    }
    var tp = createMultiDimArray('12');
    for (i = 1; i <= 12; i++) {
        if (i - yjxs < 1) {
            tps[i] = i - yjxs + 12;
        } else {
            tps[i] = i - yjxs;
        }
        var tpd;
        tpd = tps[i];
        tp[i] = "<font color=#ff0000>" + nzb[tpd] + "</font>";
    }
    //计算局=======================================
    var kq;
    kq = zfs(kz);
    if (ju == "时家") {
        kq = 0;
    }
    var jus;
    var justr;
    var jumoxing;
    if (mu == "道家") {
        jus = ((nq + yq + rq + sq + kq * 1) % (9 * 1));
        if (jus == 0) {
            jus = 9;
        }
        justr = fjjs(yinyang, jus);
        jumoxing = "道家";
    } else {
        jus = Mid(mu, 2, 1);
        justr = mu;
        yinyang = Mid(mu, 1, 1);
        jumoxing = "道家";
    }
    //计算天马---------------------------------------------
    var tm = createMultiDimArray('6');
    var tmno;
    tmno = yq;
    if (tmno > 6) {
        tmno = ((yq * 1) % (6 * 1));
    }
    if (tmno == 0) {
        tmno = 6;
    }
    tm[tmno] = "◆";
    for (i = 1; i <= 6; i++) {
        if (tm[i] != "◆") {
            tm[i] = "　";
        }
    }
    var tmstr, tmm;
    tmstr = "午申戌子寅辰";
    tmm = Mid(tmstr, tmno, 1);
    //计算地盘仪－－－－－－－－－－－－－－－－－－
    var d = createMultiDimArray('9');
    d[1] = "戊";
    d[2] = "己";
    d[3] = "庚";
    d[4] = "辛";
    d[5] = "壬";
    d[6] = "癸";
    d[7] = "丁";
    d[8] = "丙";
    d[9] = "乙";

    var yi;
    var dgs = createMultiDimArray('9');
    if (yinyang == "阳") {
        for (i = 1; i <= 9; i++) {
            if (i - jus + 1 < 1) {
                yi = (i - jus + 1) + 9;
            } else {
                yi = i - jus + 1;
            }
            dgs[i] = d[yi];
        }
    } else {
        for (i = 1; i <= 9; i++) {
            if (jus - i + 1 < 1) {
                yi = (jus - i + 1) + 9;
            } else {
                yi = jus - i + 1;
            }
            dgs[i] = d[yi];
        }
    }

    //计算直符直使＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    var zfzss, dsx, gs;
    var zfstr, zsstr;
    var zf = createMultiDimArray('9'),
    zs = createMultiDimArray('9');
    zf[1] = "蓬";
    zf[2] = "芮";
    zf[3] = "冲";
    zf[4] = "辅";
    zf[5] = "禽";
    zf[6] = "心";
    zf[7] = "柱";
    zf[8] = "任";
    zf[9] = "英";
    zs[1] = "休";
    zs[2] = "死";
    zs[3] = "伤";
    zs[4] = "杜";
    zs[5] = "中";
    zs[6] = "开";
    zs[7] = "惊";
    zs[8] = "生";
    zs[9] = "景";
    zfzss = zfzs(jus, xs, yinyang);
    if (zfzss == 0) {
        zfzss = 9;
    }
    zfstr = zf[zfzss];
    zsstr = zs[zfzss];
    //计算dsx---------------------------------------
    var dsxstr, sgy;
    dsxstr = Mid("163468725", zfzss, 1);
    dsx = Math.floor(dsxstr);
    //计算直符落宫－－－－－－－－－－－－－－－－－
    //判断是何干
    var sgs;
    var sgyd;
    sgs = sgxs;
    if (sgs == 1) {
        if (xs == 1) {
            sgy = "戊";
            sgyd = "戊";
        } else if (xs == 2) {
            sgy = "己";
            sgyd = "己";
        } else if (xs == 3) {
            sgy = "庚";
            sgyd = "庚";
        } else if (xs == 4) {
            sgy = "辛";
            sgyd = "辛";
        } else if (xs == 5) {
            sgy = "壬";
            sgyd = "壬";
        } else {
            sgy = "癸";
            sgyd = "癸";
        }
    } else {
        sgy = nga[sgs];
    }

    for (gs = 1; gs <= 9; gs++) {
        if (dgs[gs] == sgy) {
            break
        }
    }
    //计算天盘星和天盘仪－－－－－－－－－－－－－－－－－－－－－－－
    //排星盘和天仪
    var td = createMultiDimArray('8');
    td[1] = dgs[1];
    td[2] = dgs[8];
    td[3] = dgs[3];
    td[4] = dgs[4];
    td[5] = dgs[9];
    td[6] = dgs[2];
    td[7] = dgs[7];
    td[8] = dgs[6];

    //排星盘和天仪
    var tygs = createMultiDimArray('8');
    var xinjs;
    var pgs;
    var pgstr;
    pgstr = Mid("163468725", gs, 1);
    pgs = Math.floor(pgstr);
    //-------------------------
    if (pgs - dsx + 1 < 1) {
        xinjs = pgs - dsx + 1 + 8;
    } else {
        xinjs = pgs - dsx + 1;
    }
    var xin = createMultiDimArray('9');
    var xings = createMultiDimArray('9');
    xin[1] = "蓬";
    xin[2] = "任";
    xin[3] = "冲";
    xin[4] = "辅";
    xin[9] = " ";
    xin[5] = "英";
    xin[6] = "芮";
    xin[7] = "柱";
    xin[8] = "心";
    var x;
    var xys;
    for (x = 1; x <= 8; x++) {
        if (x - xinjs + 1 < 1) {
            xys = (x - xinjs + 1) + 8;
        } else {
            xys = x - xinjs + 1;
        }
        xings[x] = xin[xys];
        tygs[x] = td[xys];
    }
    //求直使落宫：============================================================
    var mengs = createMultiDimArray('9');
    var mens;
    var sgxsm;
    var menjs;
    var menjsx;
    if (sgxs == 1 || sgxs == 10) {
        sgxsm = 1;
    } else {
        sgxsm = sgxs;
    }
    if (yinyang == "阳") {
        menjsx = Mid("123456789", sgxsm, 1);
    } else {
        menjsx = Mid("198765432", sgxsm, 1);
    }
    menjs = Math.floor(menjsx);
    for (i = 1; i <= 9; i++) {
        if (i - menjs + 1 < 1) {
            mens = (i - menjs + 1) + 9;
        } else {
            mens = i - menjs + 1;
        }
        mengs[i] = zs[mens];
    }
    var zsgs;
    for (zsgs = 1; zsgs <= 9; zsgs++) {
        if (mengs[zsgs] == zsstr) {
            break
        }
    }
    var zsgsc;
    zsgsc = zsgs;
    var pdsx;
    var zspgstr;
    zspgstr = Mid("163468725", zsgs, 1);
    pdsx = Math.floor(zspgstr);
    //求排宫法门********************************
    //排转盘的暗干--------------------------------------------
    var zag = createMultiDimArray('8');
    var pmen = createMultiDimArray('8');
    var pmengs = createMultiDimArray('8');
    var pmens;
    var m;
    pmen[1] = "休";
    pmen[2] = "生";
    pmen[3] = "伤";
    pmen[4] = "杜";
    pmen[5] = "景";
    pmen[6] = "死";
    pmen[7] = "惊";
    pmen[8] = "开";

    var pmenjs;
    if (pdsx - dsx > 0) {
        pmenjs = pdsx - dsx;
    } else {
        pmenjs = pdsx - dsx + 8;
    }

    for (m = 1; m <= 8; m++) {
        if (m - pmenjs > 0) {
            pmens = m - pmenjs;
        } else {
            pmens = m - pmenjs + 8;
        }
        pmengs[m] = pmen[pmens];

        // zag(m) = td(pmens)  '道暗干           
    }
    //求天盘8神--------------------------------------------------
    //求天盘8神--------------------------------------------------
    var ts = createMultiDimArray('8');
    var tss;
    var tsjs;
    var tsgs = createMultiDimArray('8');

    ts[1] = "符";
    ts[2] = "蛇";
    ts[3] = "阴";
    ts[4] = "六";
    ts[5] = "白";
    ts[6] = "玄";
    ts[7] = "地";
    ts[8] = "天";

    tsjs = pgs;

    if (yinyang == "阳") {
        for (i = 1; i <= 8; i++) {
            if (i - tsjs + 1 < 1) {
                tss = (i - tsjs + 1) + 8;
            } else {
                tss = i - tsjs + 1;
            }
            tsgs[i] = ts[tss];
        }

    } else {

        for (i = 1; i <= 8; i++) {
            if (tsjs - i + 1 < 1) {
                tss = (tsjs - i + 1) + 8;
            } else {
                tss = tsjs - i + 1;
            }
            tsgs[i] = ts[tss];
        }
    }
    //计算暗干－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－
    var ags = createMultiDimArray('9'),
    ad = createMultiDimArray('9');
    //计算时干序数＝＝＝＝＝＝＝＝＝＝＝＝＝
    var asgxs;

    //判断时干是否和直使宫地盘奇仪一样，如果是，时干放入中宫＝＝＝＝
    if (zsgs == 5 && sgy != dgs[zsgs]) {
        zsgs = 2;
    }
    if (sgy == dgs[zsgs] || sg == "癸") {
        zsgs = 5;
    }
    if (zfstr == "禽") {
        zsgs = 5;
    }
    //计算时宫差＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    //Dim tl, tl1, tl2, tl3
    var sgcha, shiys;
    if (yinyang == "阳") {

        if (sgy == dgs[5] || Right(xshou, 1) == dgs[5]) {
            sgy = dgs[2];
        }
        //判断时干是否入中
        if (sgy == dgs[2] && sg == Right(xshou, 1)) {
            sgy = dgs[2];
        }
        if (tygs[1] == dgs[1] && tsgs[6] != "符") {
            sgy = Right(xshou, 1);
        }
        asgxs = agys(sgy);
        sgcha = asgxs - zsgs;
        if (sgcha < 0) {
            sgcha = sgcha + 9;
        }

        ad[1] = "戊";
        ad[2] = "己";
        ad[3] = "庚";
        ad[4] = "辛";
        ad[5] = "壬";
        ad[6] = "癸";
        ad[7] = "丁";
        ad[8] = "丙";
        ad[9] = "乙";
    } else {

        if (sgy == dgs[5] || Right(xshou, 1) == dgs[5]) {
            sgy = dgs[2];
        }
        if (sgy == dgs[2] && sg == Right(xshou, 1)) {
            sgy = dgs[2];
        }
        if (tygs[1] == dgs[1] && tsgs[6] != "符") {
            sgy = Right(xshou, 1);
        }
        asgxs = agyss(sgy);
        sgcha = asgxs - zsgs;
        if (sgcha < 0) {
            sgcha = sgcha + 9;
        }
        ad[1] = "戊";
        ad[2] = "乙";
        ad[3] = "丙";
        ad[4] = "丁";
        ad[5] = "癸";
        ad[6] = "壬";
        ad[7] = "辛";
        ad[8] = "庚";
        ad[9] = "己";
    }
    //排出各宫暗干  1-----------------------------------------
    var a;
    for (a = 1; a <= 9; a++) {
        shiys = sgcha + a;
        if (shiys > 9) {
            shiys = shiys - 9;
        }
        ags[a] = ad[shiys];
    }

    //dao排宫法暗干-------------------------------------------------
    var k, sgcxs, q;
    if (jumoxing == "道家") {
        // If pmengs(1) <> "<font color=#0000FF>休</font>" Then
        //计算时干的次序数
        //Dim sgcxs
        if (sg == "甲") {
            sg = sgyd;
        }

        for (sgcxs = 1; sgcxs <= 8; sgcxs++) {
            if (sg == td[sgcxs]) {
                break
            }
        }
        if (sgcxs == 9) {
            td[1] = dgs[1];
            td[2] = dgs[8];
            td[3] = dgs[3];
            td[4] = dgs[4];
            td[5] = dgs[9];
            td[6] = dgs[5];
            td[7] = dgs[7];
            td[8] = dgs[6];
            sgcxs = 6;
        }
        //判断如果sgy为dgs(5) 那么sgy=dgs()
        //asgxs = agys(sgy)
        sgcha = sgcxs - pdsx;
        if (sgcha < 0) {
            sgcha = sgcha + 8;
        }

        for (a = 1; a <= 8; a++) {
            shiys = sgcha + a;
            if (shiys > 8) {
                shiys = shiys - 8;
            }
            zag[a] = td[shiys];
        }
    }

    //将盘排整齐------------------------------------------------------------------------------
    var zty = createMultiDimArray('8');
    var qxy = createMultiDimArray('8');
    // Dim k, sgcxs, q
    var dty = createMultiDimArray('8');
    for (k = 1; k <= 8; k++) {
        if (xings[k] == "芮") {
            break
        }
    }
    qxy[k] = "禽";
    zty[k] = dgs[5];

    for (q = 1; q <= 8; q++) {
        if (ags[q] == dgs[2]) {
            dty[q] = dgs[5];
        } else {
            dty[q] = "　";
        }
    }
    if (sgcxs == 6) {
        dty[6] = dgs[2];
    }
    if (k == 1) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 2) {
        qxy[1] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[1] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 3) {
        qxy[2] = "　";
        qxy[1] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[1] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 4) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[1] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[1] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 5) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[1] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[1] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 6) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[1] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[1] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 7) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[1] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[1] = "　";
        zty[8] = "　";
    } else {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[1] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[1] = "　";
    }
    //中门转换为死门
    if (zsstr == "中") {
        zsstr = "死";
    }

    var t_str, t_gstr, pan = createMultiDimArray('3'),
    nlyear,
    yanse,
    zsx;
    t_str = "<b>公元：</b>" + y + "<b>年</b>" + mm + "<b>月</b>" + r + "<b>日</b>" + t + "<b>时</b>" + f + "<b>分</b>" + "　" + justr + "<b>局</b>" + "　";
    t_gstr = "<b>干支：</b><sapn class='fw'>" + Mid(ngz, 1, 1) + "　" + Mid(yueganzis, 1, 1) + "　" + Mid(rgz, 1, 1) + "　" + Mid(sgz, 1, 1) + "　" + Mid(kettr, 1, 1) + "" + xunk + "　" + "<br><b>　　　</b>" + Mid(ngz, 2, 1) + "<b>　</b>" + Mid(yueganzis, 2, 1) + "<b>　</b>" + Mid(rgz, 2, 1) + "<b>　</b>" + Mid(sgz, 2, 1) + "<b>　</b>" + Mid(kettr, 2, 1)+'</sapn>';
    nlyear = "<b>农历：</b>" + nlstr + "<b>日</b>" + t + "<b>时</b>" + f + "<b>分</b>" + "　<b>天马:</b>" + tmm + "　" + kmo;
    yanse = "　<span style='background-color:#FF0000'>刑</span><span style='background-color: #6699FF'>冲</span><span style='background-color: #FF00FF'>破</span><span style='background-color: #C0C0C0'>害</span><span style='background-color:#CCFFCC'>鬼</span><span style='background-color: #ffff00'>墓</span><span style='background-color: #996633'>败</span><span style='background-color: #33CC33'>空○</span><span style='background-color: #00FFFF'>迫</span>";
    zsx = "<br><b>直符：</b>" + "天" + zfstr + "　" + "<b>直使：</b>" + zsstr + "门　" + "<b>旬首：</b>" + xshou + "　";
    pan[1] = t_str + "<br>" + nlyear + "<br>" + t_gstr + "<br>" + lrsjstr + "　<b>太阴：</b>" + ylstr + yanse + zsx;
    //判断转排暗干还是飞排暗干============================================================
    //Dim pag
    var py1, py2, py3, py4, py5;
    //判断天地干是否相同
    if (tygs[1] == dgs[1] || ags[1] == dgs[1] || ags[1] == tygs[1] || zag[1] == dgs[1] || zag[1] == tygs[1]) {
        py1 = 2;
    } else {
        py1 = 0;
    }
    //判断直使落宫的干与时干是否相同 
    //判断直使落宫
    if (sg == "甲") {
        sg = sgyd;
    }
    //if zfstr="禽" then zsgsc=5
    if (dgs[zsgsc] == sg && tygs[1] == dgs[1]) {
        py2 = 1;
    } else {
        py2 = 0;
    }
    //判断直使落宫的干与旬首是否相同
    if (dgs[zsgsc] == Right(xshou, 1) && tygs[1] == dgs[1]) {
        py3 = 1;
    } else {
        py3 = 0;
    }
    //判断直符是否落2宫
    if (tsgs[6] == "符" && py2 == 1 || py3 == 1) {
        py4 = 1;
    } else {
        py4 = 0;
    }
    py5 = py1 + py2 + py3 + py4;
    //显示============================================
    //document.write(ystr+" "+ygz+" "+dstr+" "+sgz+" "+ kgz+"  "+justr)
    var z = createMultiDimArray('8'),
    a = createMultiDimArray('8');

    if (py5 < 2) {
        for (q = 1; q <= 8; q++) {
            if (zag[q] == dgs[2]) {
                dty[q] = dgs[5];
            } else if (zag[q] == dgs[5]) { //#808080
                dty[q] = dgs[2];
            } else {
                dty[q] = "";
            }
            a[q] = "<font color='#637B9C'>" + dty[q]+ zag[q] + "</font>";
        }

    } else {
        for (q = 1; q <= 9; q++) {
            dty[q] = "";
            a[q] = "<font color='#637B9C'>" + dty[q]+ ags[q] + "</font>";
        }

    }
    //z(1)=tsgs(1)+kkk(1)+a(1)+"<br>"+tygs(1)+zty(1)+"　"+xings(1)+"<br>"+dgs(1)+"　　"+pmengs(1)
    //z(2)=tsgs(2)+kkk(2)+a(2)+"<br>"+tygs(2)+zty(2)+"　"+xings(2)+"<br>"+dgs(8)+"　　"+pmengs(2)
    //z(3)=tsgs(3)+kkk(3)+a(3)+"<br>"+tygs(3)+zty(3)+"　"+xings(3)+"<br>"+dgs(3)+"　　"+pmengs(3)
    //z(4)=tsgs(4)+kkk(4)+a(4)+"<br>"+tygs(4)+zty(4)+"　"+xings(4)+"<br>"+dgs(4)+"　　"+pmengs(4) 
    //z(5)=tsgs(5)+kkk(5)+a(5)+"<br>"+tygs(5)+zty(5)+"　"+xings(5)+"<br>"+dgs(9)+"　　"+pmengs(5)
    //z(6)=tsgs(6)+kkk(6)+a(6)+"<br>"+tygs(6)+zty(6)+"　"+xings(6)+"<br>"+dgs(2)+dgs(5)+"　"+pmengs(6)
    //z(7)=tsgs(7)+kkk(7)+a(7)+"<br>"+tygs(7)+zty(7)+"　"+xings(7)+"<br>"+dgs(7)+"　　"+pmengs(7)
    //z(8)=tsgs(8)+kkk(8)+a(8)+"<br>"+tygs(8)+zty(8)+"　"+xings(8)+"<br>"+dgs(6)+"　　"+pmengs(8)
    if (bv == 1) {
        for (i = 1; i <= 8; i++) {
            pmengs[i] = mkz(pmengs[i], i);
        }
        for (i = 1; i <= 9; i++) {
            //tygsa(i)=tygs(i)
            //tygsb(i)=tygs(i)
            //tygsc(i)=tygs(i)
            //tygsd(i)=tygs(i)
            //tygse(i)=tygs(i)
            //刑=============================
            tygs[i] = jxkza(tygs[i], i);
            dgs[i] = jxkza2(dgs[i], i);
            zty[i] = jxkza(zty[i], i);
            //冲============================
            tygs[i] = chong(tygs[i], i);
            dgs[i] = chong2(dgs[i], i);
            zty[i] = chong(zty[i], i);
            //破============================
            tygs[i] = po(tygs[i], i);
            dgs[i] = po2(dgs[i], i);
            zty[i] = po(zty[i], i);
            //害============================
            tygs[i] = hai(tygs[i], i);
            dgs[i] = hai2(dgs[i], i);
            zty[i] = hai(zty[i], i);
            //鬼============================
            tygs[i] = guis(tygs[i], i);
            dgs[i] = guis2(dgs[i], i);
            zty[i] = guis(zty[i], i);
            //墓============================
            tygs[i] = mus(tygs[i], i);
            dgs[i] = mus2(dgs[i], i);
            zty[i] = mus(zty[i], i);
            //败============================
            tygs[i] = bai(tygs[i], i);
            dgs[i] = bai2(dgs[i], i);
            zty[i] = bai(zty[i], i);
        }
    }
    //========================================================================================
    var qmcrstr;
    if (py5 < 2) {
        if (tsgs[6] == "符") {
            tsgs[6] = "<span style='background: #ffff00';>" + "符</span>";
        }
         z[1]=tsgs[1]+kkk[1]+a[1]+"<br>"+tygs[1]+zty[1]+"　"+xings[1]+"<br>"+dgs[1]+"　　"+pmengs[1];z[2]=tsgs[2]+kkk[2]+a[2]+"<br>"+tygs[2]+zty[2]+"　"+xings[2]+"<br>"+dgs[8]+"　　"+pmengs[2];z[3]=tsgs[3]+kkk[3]+a[3]+"<br>"+tygs[3]+zty[3]+"　"+xings[3]+"<br>"+dgs[3]+"　　"+pmengs[3];z[4]=tsgs[4]+kkk[4]+a[4]+"<br>"+tygs[4]+zty[4]+"　"+xings[4]+"<br>"+dgs[4]+"　　"+pmengs[4];z[5]=tsgs[5]+kkk[5]+a[5]+"<br>"+tygs[5]+zty[5]+"　"+xings[5]+"<br>"+dgs[9]+"　　"+pmengs[5];z[6]=tsgs[6]+kkk[6]+a[6]+"<br>"+tygs[6]+zty[6]+"　"+xings[6]+"<br>"+dgs[2]+dgs[5]+"　"+pmengs[6];z[7]=tsgs[7]+kkk[7]+a[7]+"<br>"+tygs[7]+zty[7]+"　"+xings[7]+"<br>"+dgs[7]+"　　"+pmengs[7];z[8]=tsgs[8]+kkk[8]+a[8]+"<br>"+tygs[8]+zty[8]+"　"+xings[8]+"<br>"+dgs[6]+"　　"+pmengs[8];qmcrstr="<table border='0' width='100%' id='table1' cellspacing='0' cellpadding='0'> <tr>"+"<td width='85' align='center'>"+ma[3]+"</td>"+"<td width='58' align='center'>"+ty[6]+"<br>"+l6+"<br>"+tp[6]+"　"+dihu[6]+"</td>"+"<td width='58' align='center'>"+ty[7]+"<br>"+l7+"<br>"+tp[7]+tm[1]+dihu[7]+"</td>"+"<td width='58' align='center'>"+ty[8]+"<br>"+l8+"<br>"+tp[8]+"　"+dihu[8]+"</td>"+"<td width='85' align='center'>"+ma[4]+"</td></tr> <tr>"+"<td width='85' align='right' height='60'>"+tp[5]+"<br>"+ty[5]+l5+"<br>"+tm[6]+dihu[5]+"</td>"+"<td width='182' colspan='3' rowspan='3'>  <table  border='1' width='182' id='table2' cellspacing='0' cellpadding='3' bordercolor='#C0C0C0' bgcolor='#FFFFFF'><tr>"+"<td width='58'>"+z[4]+"</td>"+"<td width='58'>"+z[5]+"</td>"+"<td width='58'>"+z[6]+"</td></tr> <tr>"+"<td width='58'>"+z[3]+"</td>"+"<td width='58'>&nbsp;</td>"+"<td width='58'>"+z[7]+"</td></tr> <tr>"+"<td width='58'>"+z[2]+"</td>"+"<td width='58'>"+z[1]+"</td>"+"<td width='58'>"+z[8]+"</td></tr></table></td>"+"<td width='85' align='left' height='60'>"+tp[9]+tm[2]+"<br>"+l9+ty[9]+"<br>"+dihu[9]+"</td></tr><tr>"+"<td width='85' align='right' height='60'>"+tp[4]+"<br>"+ty[4]+l4+"<br>"+dihu[4]+"</td>"+"<td width='85' align='left' height='60'>"+tp[10]+"<br>"+l10+ty[10]+"<br>"+dihu[10]+"</td></tr><tr>"+"<td width='85' align='right' height='60'>"+tp[3]+"<br>"+ty[3]+l3+"<br>"+tm[5]+dihu[3]+"</td>"+"<td width='85' align='left' height='60'>"+tp[11]+tm[3]+"<br>"+l11+ty[11]+"<br>"+dihu[11]+"</td> </tr><tr>"+"<td width='85' align='center'>"+ma[1]+"</td>"+"<td width='58' align='center'>"+tp[2]+"　"+dihu[2]+"<br>"+l2+"<br>"+ty[2]+"</td>"+"<td width='58' align='center'>"+tp[1]+tm[4]+dihu[1]+"<br>"+l1+"<br>"+ty[1]+"</td>"+"<td width='58' align='center'>"+tp[12]+"　"+dihu[12]+"<br>"+l12+"<br>"+ty[12]+"</td>"+"<td width='85' align='center'>"+ma[2]+"</td></tr></table>";pan[2]=qmcrstr;}else{z[1]=tsgs[1]+kkk[1]+a[1]+"<br>"+tygs[1]+zty[1]+"　"+xings[1]+"<br>"+dgs[1]+"　　"+pmengs[1];z[2]=tsgs[2]+kkk[2]+a[8]+"<br>"+tygs[2]+zty[2]+"　"+xings[2]+"<br>"+dgs[8]+"　　"+pmengs[2];z[3]=tsgs[3]+kkk[3]+a[3]+"<br>"+tygs[3]+zty[3]+"　"+xings[3]+"<br>"+dgs[3]+"　　"+pmengs[3];z[4]=tsgs[4]+kkk[4]+a[4]+"<br>"+tygs[4]+zty[4]+"　"+xings[4]+"<br>"+dgs[4]+"　　"+pmengs[4];z[5]=tsgs[5]+kkk[5]+a[9]+"<br>"+tygs[5]+zty[5]+"　"+xings[5]+"<br>"+dgs[9]+"　　"+pmengs[5];z[6]=tsgs[6]+kkk[6]+a[2]+"<br>"+tygs[6]+zty[6]+"　"+xings[6]+"<br>"+dgs[2]+dgs[5]+"　"+pmengs[6];z[7]=tsgs[7]+kkk[7]+a[7]+"<br>"+tygs[7]+zty[7]+"　"+xings[7]+"<br>"+dgs[7]+"　　"+pmengs[7];z[8]=tsgs[8]+kkk[8]+a[6]+"<br>"+tygs[8]+zty[8]+"　"+xings[8]+"<br>"+dgs[6]+"　　"+pmengs[8];qmcrstr="<table border='0' width='100%' id='table1' cellspacing='0' cellpadding='0'> <tr>"+"<td width='85' align='center'>"+ma[3]+"</td>"+"<td width='58' align='center'>"+ty[6]+"<br>"+l6+"<br>"+tp[6]+"　"+dihu[6]+"</td>"+"<td width='58' align='center'>"+ty[7]+"<br>"+l7+"<br>"+tp[7]+tm[1]+dihu[7]+"</td>"+"<td width='58' align='center'>"+ty[8]+"<br>"+l8+"<br>"+tp[8]+"　"+dihu[8]+"</td>"+"<td width='85' align='center'>"+ma[4]+"</td></tr> <tr>"+"<td width='85' align='right' height='60'>"+tp[5]+"<br>"+ty[5]+l5+"<br>"+tm[6]+dihu[5]+"</td>"+"<td width='182' colspan='3' rowspan='3'>  <table  border='1' width='182' id='table2' cellspacing='0' cellpadding='3' bordercolor='#C0C0C0' bgcolor='#FFFFFF'><tr>"+"<td width='58'>"+z[4]+"</td>"+"<td width='58'>"+z[5]+"</td>"+"<td width='58'>"+z[6]+"</td></tr> <tr>"+"<td width='58'>"+z[3]+"</td>"+"<td width='58' valign='top' align='right'>"+"<div style='padding-right:5px'>"+a[5]+"</div></td>"+"<td width='58'>"+z[7]+"</td></tr> <tr>"+"<td width='58'>"+z[2]+"</td>"+"<td width='58'>"+z[1]+"</td>"+"<td width='58'>"+z[8]+"</td></tr></table></td>"+"<td width='85' align='left' height='60'>"+tp[9]+tm[2]+"<br>"+l9+ty[9]+"<br>"+dihu[9]+"</td></tr><tr>"+"<td width='85' align='right' height='60'>"+tp[4]+"<br>"+ty[4]+l4+"<br>"+dihu[4]+"</td>"+"<td width='85' align='left' height='60'>"+tp[10]+"<br>"+l10+ty[10]+"<br>"+dihu[10]+"</td></tr><tr>"+"<td width='85' align='right' height='60'>"+tp[3]+"<br>"+ty[3]+l3+"<br>"+tm[5]+dihu[3]+"</td>"+"<td width='85' align='left' height='60'>"+tp[11]+tm[3]+"<br>"+l11+ty[11]+"<br>"+dihu[11]+"</td> </tr><tr>"+"<td width='85' align='center'>"+ma[1]+"</td>"+"<td width='58' align='center'>"+tp[2]+"　"+dihu[2]+"<br>"+l2+"<br>"+ty[2]+"</td>"+"<td width='58' align='center'>"+tp[1]+tm[4]+dihu[1]+"<br>"+l1+"<br>"+ty[1]+"</td>"+"<td width='58' align='center'>"+tp[12]+"　"+dihu[12]+"<br>"+l12+"<br>"+ty[12]+"</td>"+"<td width='85' align='center'>"+ma[2]+"</td></tr></table>";
        pan[2] = qmcrstr;
    }

    //显示=======================================================
    bzstr = "干支：" + ngz + "年." + yueganzis + "月." + rgz + "日." + sgz + "时." + kettr + kmo + "　　" + yjstr + "<br>" + nlstr + xunk + justr + "<br>" + zfstr + zsstr + jumoxing + "<br>";
    //显示===========================================================
    pan[0] = pan[1] + "<br>" + pan[2] + "<br>" + "<div style='width:314px'><div style='border-radius:6px;border: 2px #C0C0C0 solid;width:180px;height:68px;background-color:#ffffff;margin:0 auto;text-align: center;padding:6px'>" + aaabs + "</div></div>";

    HTMLview1.innerHTML = "<div style='width:314px;font-size:12px;margin: 0 auto'>" + pan[0] + "</div>";

    return savethefunction_rvar;
}

//计算局数函数－－－－－－－－－－－－－－－－－－
function fjjs(yy, sjss) {
    savethefunction_rvar = "";
    savethefunction_rvar = yy + sjss;
    return savethefunction_rvar;
}

//计算直符直使序数函数－－－－－－－－－－－－－－－－－－－－－－－－－－
//求直符和直使
//阳遁时：直符直使序数=局数+时辰所在旬序数-1
//阴遁时：直符直使序数=局数-时辰所在旬序数+1
//------------------------------------------------------------------------
function zfzs(jus, xss, yyp) {
    savethefunction_rvar = "";
    var fsxs;
    if (yyp == "阳") {
        fsxs = jus + xss - 1;
    } else {
        fsxs = jus - xss + 1;
    }
    if (fsxs <= 0) {
        fsxs = fsxs + 9;
    } else if (fsxs > 9) {
        fsxs = fsxs - 9;
    } else {
        fsxs = fsxs;
    }
    savethefunction_rvar = ((fsxs * 1) % (9 * 1));
    return savethefunction_rvar;
}

//计算农历===========================================================
function nl(nian, yue, ri, can) {
    savethefunction_rvar = "";

    var TianGan = createMultiDimArray('9'),
    DiZhi = createMultiDimArray('11'),
    ShuXiang = createMultiDimArray('11'),
    DayName = createMultiDimArray('30'),
    MonName = createMultiDimArray('12');
    var curTime, curYear, curMonth, curDay, curWeekday;
    var i, m, n, k, isEnd, bit, TheDate;
    var WeekName = createMultiDimArray('7'),
    MonthAdd = createMultiDimArray('11'),
    NongliData = createMultiDimArray('99');

    curTime = dateserial(nian, yue, ri);

    //星期名
    WeekName[0] = " * ";
    WeekName[1] = "星期日";
    WeekName[2] = "星期一";
    WeekName[3] = "星期二";
    WeekName[4] = "星期三";
    WeekName[5] = "星期四";
    WeekName[6] = "星期五";
    WeekName[7] = "星期六";
    //天干名称
    TianGan[0] = "甲";
    TianGan[1] = "乙";
    TianGan[2] = "丙";
    TianGan[3] = "丁";
    TianGan[4] = "戊";
    TianGan[5] = "己";
    TianGan[6] = "庚";
    TianGan[7] = "辛";
    TianGan[8] = "壬";
    TianGan[9] = "癸";
    //地支名称
    DiZhi[0] = "子";
    DiZhi[1] = "丑";
    DiZhi[2] = "寅";
    DiZhi[3] = "卯";
    DiZhi[4] = "辰";
    DiZhi[5] = "巳";
    DiZhi[6] = "午";
    DiZhi[7] = "未";
    DiZhi[8] = "申";
    DiZhi[9] = "酉";
    DiZhi[10] = "戌";
    DiZhi[11] = "亥";
    //属相名称
    ShuXiang[0] = "鼠";
    ShuXiang[1] = "牛";
    ShuXiang[2] = "虎";
    ShuXiang[3] = "兔";
    ShuXiang[4] = "龙";
    ShuXiang[5] = "蛇";
    ShuXiang[6] = "马";
    ShuXiang[7] = "羊";
    ShuXiang[8] = "猴";
    ShuXiang[9] = "鸡";
    ShuXiang[10] = "狗";
    ShuXiang[11] = "猪";
    //农历日期名
    DayName[0] = "*";
    DayName[1] = "01";
    DayName[2] = "02";
    DayName[3] = "03";
    DayName[4] = "04";
    DayName[5] = "05";
    DayName[6] = "06";
    DayName[7] = "07";
    DayName[8] = "08";
    DayName[9] = "09";
    DayName[10] = "10";
    DayName[11] = "11";
    DayName[12] = "12";
    DayName[13] = "13";
    DayName[14] = "14";
    DayName[15] = "15";
    DayName[16] = "16";
    DayName[17] = "17";
    DayName[18] = "18";
    DayName[19] = "19";
    DayName[20] = "20";
    DayName[21] = "21";
    DayName[22] = "22";
    DayName[23] = "23";
    DayName[24] = "24";
    DayName[25] = "25";
    DayName[26] = "26";
    DayName[27] = "27";
    DayName[28] = "28";
    DayName[29] = "29";
    DayName[30] = "30";
    //农历月份名
    MonName[0] = "*";
    MonName[1] = "01";
    MonName[2] = "02";
    MonName[3] = "03";
    MonName[4] = "04";
    MonName[5] = "05";
    MonName[6] = "06";
    MonName[7] = "07";
    MonName[8] = "08";
    MonName[9] = "09";
    MonName[10] = "10";
    MonName[11] = "11";
    MonName[12] = "12";
    //公历每月前面的天数
    MonthAdd[0] = 0;
    MonthAdd[1] = 31;
    MonthAdd[2] = 59;
    MonthAdd[3] = 90;
    MonthAdd[4] = 120;
    MonthAdd[5] = 151;
    MonthAdd[6] = 181;
    MonthAdd[7] = 212;
    MonthAdd[8] = 243;
    MonthAdd[9] = 273;
    MonthAdd[10] = 304;
    MonthAdd[11] = 334;
    //农历数据
    NongliData[0] = 2635;
    NongliData[1] = 333387;
    NongliData[2] = 1701;
    NongliData[3] = 1748;
    NongliData[4] = 267701;
    NongliData[5] = 694;
    NongliData[6] = 2391;
    NongliData[7] = 133423;
    NongliData[8] = 1175;
    NongliData[9] = 396438;
    NongliData[10] = 3402;
    NongliData[11] = 3749;
    NongliData[12] = 331177;
    NongliData[13] = 1453;
    NongliData[14] = 694;
    NongliData[15] = 201326;
    NongliData[16] = 2350;
    NongliData[17] = 465197;
    NongliData[18] = 3221;
    NongliData[19] = 3402;
    NongliData[20] = 400202;
    NongliData[21] = 2901;
    NongliData[22] = 1386;
    NongliData[23] = 267611;
    NongliData[24] = 605;
    NongliData[25] = 2349;
    NongliData[26] = 137515;
    NongliData[27] = 2709;
    NongliData[28] = 464533;
    NongliData[29] = 1738;
    NongliData[30] = 2901;
    NongliData[31] = 330421;
    NongliData[32] = 1242;
    NongliData[33] = 2651;
    NongliData[34] = 199255;
    NongliData[35] = 1323;
    NongliData[36] = 529706;
    NongliData[37] = 3733;
    NongliData[38] = 1706;
    NongliData[39] = 398762;
    NongliData[40] = 2741;
    NongliData[41] = 1206;
    NongliData[42] = 267438;
    NongliData[43] = 2647;
    NongliData[44] = 1318;
    NongliData[45] = 204070;
    NongliData[46] = 3477;
    NongliData[47] = 461653;
    NongliData[48] = 1386;
    NongliData[49] = 2413;
    NongliData[50] = 330077;
    NongliData[51] = 1197;
    NongliData[52] = 2637;
    NongliData[53] = 268877;
    NongliData[54] = 3365;
    NongliData[55] = 531109;
    NongliData[56] = 2900;
    NongliData[57] = 2922;
    NongliData[58] = 398042;
    NongliData[59] = 2395;
    NongliData[60] = 1179;
    NongliData[61] = 267415;
    NongliData[62] = 2635;
    NongliData[63] = 661067;
    NongliData[64] = 1701;
    NongliData[65] = 1748;
    NongliData[66] = 398772;
    NongliData[67] = 2742;
    NongliData[68] = 2391;
    NongliData[69] = 330031;
    NongliData[70] = 1175;
    NongliData[71] = 1611;
    NongliData[72] = 200010;
    NongliData[73] = 3749;
    NongliData[74] = 527717;
    NongliData[75] = 1452;
    NongliData[76] = 2742;
    NongliData[77] = 332397;
    NongliData[78] = 2350;
    NongliData[79] = 3222;
    NongliData[80] = 268949;
    NongliData[81] = 3402;
    NongliData[82] = 3493;
    NongliData[83] = 133973;
    NongliData[84] = 1386;
    NongliData[85] = 464219;
    NongliData[86] = 605;
    NongliData[87] = 2349;
    NongliData[88] = 334123;
    NongliData[89] = 2709;
    NongliData[90] = 2890;
    NongliData[91] = 267946;
    NongliData[92] = 2773;
    NongliData[93] = 592565;
    NongliData[94] = 1210;
    NongliData[95] = 2651;
    NongliData[96] = 395863;
    NongliData[97] = 1323;
    NongliData[98] = 2707;
    NongliData[99] = 265877;
    NongliData[100] = 1706;
    NongliData[101] = 2773;
    NongliData[102] = 133557;
    NongliData[103] = 1206;
    NongliData[104] = 398510;
    NongliData[105] = 2638;
    NongliData[106] = 3366;
    NongliData[107] = 335142;
    NongliData[108] = 3411;
    NongliData[109] = 1450;
    NongliData[110] = 200042;
    NongliData[111] = 2413;
    NongliData[112] = 723293;
    NongliData[113] = 1197;
    NongliData[114] = 2637;
    NongliData[115] = 399947;
    NongliData[116] = 3365;
    NongliData[117] = 3410;
    NongliData[118] = 334676;
    NongliData[119] = 2906;
    NongliData[120] =1389;
    NongliData[120] =133467;
    NongliData[121] =2395;
    NongliData[122] =1179;
    NongliData[123] =2635;
    NongliData[124] =2725;
    NongliData[125] =333477;
    NongliData[126] =1746;
    NongliData[127] =2778;
    NongliData[128] =199350;
    NongliData[129] =2359;
    NongliData[130] =526639;
    NongliData[131] =1175;
    NongliData[132] =1611;
    NongliData[133] =396618;
    NongliData[134] =3750;
    NongliData[135] =1706;
    NongliData[136] =267628;
    NongliData[137] =2734;
    NongliData[138] =2350;
    //生成当前公历年、月、日 ==> GongliStr
    curYear = Year(curTime);
    curMonth = Month(curTime);
    curDay = Day(curTime);
    GongliStr = curYear + "年";
    if ((curMonth < 10)) {
        GongliStr = GongliStr + "0" + curMonth + "月";
    } else {
        GongliStr = GongliStr + curMonth + "月";
    }
    if ((curDay < 10)) {
        GongliStr = GongliStr + "0" + curDay + "日";
    } else {
        GongliStr = GongliStr + curDay + "日";
    }
    //生成当前公历星期 ==> WeekdayStr
    curWeekday = Weekday(curTime);
    WeekdayStr = WeekName[curWeekday];
    //计算到初始时间1921年2月8日的天数：1921-2-8(正月初一)
    var cm;
    cm = Math.floor(curMonth - 1);
    TheDate = (curYear - 1921) * 365 + Math.floor((curYear - 1921) / 4) + curDay + MonthAdd[cm] - 38;
    if (((((curYear * 1) % (4 * 1))) == 0 && curMonth > 2)) {
        TheDate = TheDate + 1;
    }
    //计算农历天干、地支、月、日
    isEnd = 0;
    m = 0;
    do {
        if ((NongliData[m] < 4095)) {
            k = 11;
        } else {
            k = 12;
        }
        n = k;
        do {
            if ((n < 0)) {
                break;
            }
            //获取NongliData(m)的第n个二进制位的值
            bit = NongliData[m];
            for (i = 1; i <= n; i += 1) {
                bit = Math.floor(bit / 2);
            }
            bit = ((bit * 1) % (2 * 1));
            if ((TheDate <= 29 + bit)) {
                isEnd = 1;
                break;
            }
            TheDate = TheDate - 29 - bit;
            n = n - 1;
        } while ( 0 < 1 );
        if ((isEnd == 1)) {
            break;
        }
        m = m + 1;
    } while ( 0 < 1 );
    curYear = 1921 + m;
    curMonth = k - n + 1;
    curDay = TheDate;
    if ((k == 12)) {
        if ((curMonth == (Math.floor(NongliData[m] / 65536) + 1))) {
            curMonth = 1 - curMonth;
        } else if ((curMonth > (Math.floor(NongliData[m] / 65536) + 1))) {
            curMonth = curMonth - 1;
        }
    }
    //生成农历天干、地支、属相 ==> NongliStr
    var tg, dz, sx;
    tg = (((curYear - 4 * 1) % (((60 * 1))) * 1) % (10 * 1));
    dz = (((curYear - 4 * 1) % (((60 * 1))) * 1) % (12 * 1));
    sx = (((curYear - 4 * 1) % (((60 * 1))) * 1) % (12 * 1));
    NongliStr = "农历" + TianGan[tg] + DiZhi[dz] + "年";
    NongliStr = NongliStr + "(" + ShuXiang[sx] + ")";
    //生成农历月、日 ==> NongliDayStr
    if ((curMonth < 1)) {
        var mn;
        mn = -1 * curMonth;
        NongliDayStr = "闰" + MonName[mn];
    } else {
        NongliDayStr = MonName[curMonth];
    }
    NongliDayStr = NongliDayStr + "月";
    NongliDayStr = NongliDayStr + DayName[curDay];
    if (can == 0) {
        savethefunction_rvar = NongliStr + NongliDayStr;
    } else {
        savethefunction_rvar = NongliDayStr;
    }
    console.log('aa:'+savethefunction_rvar);
    return savethefunction_rvar;
}
window.addEventListener('load',function() {
    Form5.style.display = 'block';
    if (true){
        HTMLview1_ref = new iScroll('HTMLview1_scroller', {
            bounce: false,
            zoom: true,
            hScrollbar:true,
            vScrollbar: false,
            mouseWheel: true,
            scrollbars: true
        });
        console.log(1111);
    }
   

    
    HTMLview1.refresh = function() {
        console.log(2222);

        setTimeout(HTMLview1_ref.refresh(), 100)
    };
    console.log(3333);
    NSB.addProperties(HTMLview1, HTMLview1_scroller);
    NSB.addProperties(TitleBar8);
    HTMLview1.refresh();
    Form5.style.display = 'none';

},false);
NSB.addProperties(Form5);

TitleBar8.onclick = function(choice) {
    if (choice == "返回") {
        setTimeout(form1show, 100);
    }
    if (choice == "保存") {
        //shujv()
        var y, m, r, t, f, j, s;
        y = ComboBox1.childNodes[0].value;
        m = nom(ComboBox2.childNodes[0].value);
        r = nom(ComboBox3.childNodes[0].value);
        t = nom(ComboBox4.childNodes[0].value);
        f = nom(ComboBox5.childNodes[0].value);
        j = ComboBox6.childNodes[0].value;
        s = ComboBox7.childNodes[0].value;
        mi2.setValue(2, y + "年" + m + "月" + r + "日" + t + "时" + f + "分" + j + s);
        setTimeout(form8show, 100);
    }
    if (choice == "转宫") {

        // if (localStorage.n1b2 != undefined) {
            qm2(1);
            setTimeout(form5show, 100);
        // } else {
        //     alertWin("白云奇门", "<div style='padding-top:70px;font-size:14px;'>软件未注册，请退出此窗口，点击确认注册</div>", 300, 200);
        // }

    }
    return savethefunction_rvar;
}

function nom(x) {
    if (Math.floor(x) < 10) {
        savethefunction_rvar = 0 + x;
    } else {
        savethefunction_rvar = x;
    }
    return savethefunction_rvar;
}
//判断节气－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－
function jqstrt(snianb, nlyjb, d, t) {
    var y = createMultiDimArray('14');
    y[0] = datevalue(Mid(nstr(Math.floor(snianb) - 1), 116, 5) + "/" + (Math.floor(snianb) - 1) + " " + Mid(tnstr(Math.floor(snianb) - 1), 116, 5));
    y[1] = datevalue(Mid(d, 6, 5) + "/" + snianb + " " + Mid(t, 6, 5));
    y[2] = datevalue(Mid(d, 16, 5) + "/" + snianb + " " + Mid(t, 16, 5));
    y[3] = datevalue(Mid(d, 26, 5) + "/" + snianb + " " + Mid(t, 26, 5));
    y[4] = datevalue(Mid(d, 36, 5) + "/" + snianb + " " + Mid(t, 36, 5));
    y[5] = datevalue(Mid(d, 46, 5) + "/" + snianb + " " + Mid(t, 46, 5));
    y[6] = datevalue(Mid(d, 56, 5) + "/" + snianb + " " + Mid(t, 56, 5));
    y[7] = datevalue(Mid(d, 66, 5) + "/" + snianb + " " + Mid(t, 66, 5));
    y[8] = datevalue(Mid(d, 76, 5) + "/" + snianb + " " + Mid(t, 76, 5));
    y[9] = datevalue(Mid(d, 86, 5) + "/" + snianb + " " + Mid(t, 86, 5));
    y[10] = datevalue(Mid(d, 96, 5) + "/" + snianb + " " + Mid(t, 96, 5));
    y[11] = datevalue(Mid(d, 106, 5) + "/" + snianb + " " + Mid(t, 106, 5));
    y[12] = datevalue(Mid(d, 116, 5) + "/" + snianb + " " + Mid(t, 116, 5));
    y[13] = datevalue(Mid(nstr(Math.floor(snianb) + 1), 6, 5) + "/" + (Math.floor(snianb) + 1) + " " + Mid(tnstr(Math.floor(snianb) + 1), 6, 5));
    var gihes = createMultiDimArray('14');
    gihes[0] = "大雪";
    gihes[1] = "小寒";
    gihes[2] = "立春";
    gihes[3] = "惊蛰";
    gihes[4] = "清明";
    gihes[5] = "立夏";
    gihes[6] = "芒种";
    gihes[7] = "小暑";
    gihes[8] = "立秋";
    gihes[9] = "白露";
    gihes[10] = "寒露";
    gihes[11] = "立冬";
    gihes[12] = "大雪";
    gihes[13] = "小寒";
    //DATEDIFF("n", DATESERIAL(1/1/1921), nlyjb) 
    var i, ii;
    ii = i + 1;
    for (i = 0; i <= 12; i++) {
        if (datediff("n", dateserial(1 / 1 / 1921), nlyjb) >= datediff("n", dateserial(1 / 1 / 1921), y[i]) && datediff("n", dateserial(1 / 1 / 1921), nlyjb) < datediff("n", dateserial(1 / 1 / 1921), y[ii])) {
            break
        }
    }
    // 白云奇门
    savethefunction_rvar = y[6];
    return savethefunction_rvar;
}

//计算月将节气函数－－－－－－－－－－－－－－－－－－－－－－
function yjsjsx(snian, nlyj, d, t) {
    var gihe;
    var jieqi = createMultiDimArray('26');
    var gh = createMultiDimArray('25');
    gh[0] = datediff("n", dateserial(1 / 1 / 1921), datevalue("1/1/" + snian + " " + "00:00")); //"大雪
    gh[1] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 6, 5) + "/" + snian + " " + Mid(t, 6, 5))); //1/6""小寒"
    gh[2] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 11, 5) + "/" + snian + " " + Mid(t, 11, 5))); //1/20"大寒"
    gh[3] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 16, 5) + "/" + snian + " " + Mid(t, 16, 5))); //2/4"立春"
    gh[4] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 21, 5) + "/" + snian + " " + Mid(t, 21, 5))); //2/19"雨水"
    gh[5] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 26, 5) + "/" + snian + " " + Mid(t, 26, 5))); //3/6"惊蛰"
    gh[6] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 31, 5) + "/" + snian + " " + Mid(t, 31, 5))); //3/21"春分"
    gh[7] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 36, 5) + "/" + snian + " " + Mid(t, 36, 5))); //4/5"清明"
    gh[8] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 41, 5) + "/" + snian + " " + Mid(t, 41, 5))); //4/20"谷雨"
    gh[9] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 46, 5) + "/" + snian + " " + Mid(t, 46, 5))); //5/6"立夏"
    gh[10] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 51, 5) + "/" + snian + " " + Mid(t, 51, 5))); //5/21"小满"
    gh[11] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 56, 5) + "/" + snian + " " + Mid(t, 56, 5))); //6/6"芒种"
    gh[12] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 61, 5) + "/" + snian + " " + Mid(t, 61, 5))); //6/22"夏至"
    gh[13] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 66, 5) + "/" + snian + " " + Mid(t, 66, 5))); //7/8"小暑"
    gh[14] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 71, 5) + "/" + snian + " " + Mid(t, 71, 5))); //7/23"大暑"
    gh[15] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 76, 5) + "/" + snian + " " + Mid(t, 76, 5))); //8/8"立秋"
    gh[16] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 81, 5) + "/" + snian + " " + Mid(t, 81, 5))); //8/24"处暑"
    gh[17] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 86, 5) + "/" + snian + " " + Mid(t, 86, 5))); //9/8"白露"
    gh[18] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 91, 5) + "/" + snian + " " + Mid(t, 91, 5))); //9/23"秋分"
    gh[19] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 96, 5) + "/" + snian + " " + Mid(t, 96, 5))); //10/9"寒露"
    gh[20] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 101, 5) + "/" + snian + " " + Mid(t, 101, 5))); //10/24"霜降"
    gh[21] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 106, 5) + "/" + snian + " " + Mid(t, 106, 5))); //11/8"立冬"
    gh[22] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 111, 5) + "/" + snian + " " + Mid(t, 111, 5))); //11/23"小雪"
    gh[23] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 116, 5) + "/" + snian + " " + Mid(t, 116, 5))); //12/7"大雪
    gh[24] = datediff("n", dateserial(1 / 1 / 1921), datevalue(Mid(d, 121, 5) + "/" + snian + " " + Mid(t, 121, 5))); //12/22"冬至"
    gh[25] = datediff("n", dateserial(1 / 1 / 1921), datevalue("1/1/" + (_jsCint(snian) + 1) + " " + "00:00")); //"大雪节内
    //-------------------------------------------------------------------DATEDIFF("n", DATESERIAL(1/1/1921), nlyj) -
    var df;
    df = datediff("n", dateserial(1 / 1 / 1921), nlyj);
    if (df >= gh[2] && df < gh[4]) {
        gihe = "子01";
    } //十二月
    if (df >= gh[4] && df < gh[6]) {
        gihe = "亥12";
    } //正月
    if (df >= gh[6] && df < gh[8]) {
        gihe = "戌11";
    } //二月
    if (df >= gh[8] && df < gh[10]) {
        gihe = "酉10";
    } //三月
    if (df >= gh[10] && df < gh[12]) {
        gihe = "申09";
    } //四月
    if (df >= gh[12] && df < gh[14]) {
        gihe = "未08";
    } //五月
    if (df >= gh[14] && df < gh[16]) {
        gihe = "午07";
    } //六月
    if (df >= gh[16] && df < gh[18]) {
        gihe = "巳06";
    } //七月
    if (df >= gh[18] && df < gh[20]) {
        gihe = "辰05";
    } //八月
    if (df >= gh[20] && df < gh[22]) {
        gihe = "卯04";
    } //九月
    if (df >= gh[22] && df < gh[24]) {
        gihe = "寅03";
    } //十月
    if (df >= gh[24] && df < gh[25]) {
        gihe = "丑02";
    } //十一月*
    if (df >= gh[0] && df < gh[2]) {
        gihe = "丑02";
    } //十一月*
    savethefunction_rvar = gihe;
    return savethefunction_rvar;
}
//正式显示===========================================================================================================
//阴六壬==========================================================================================================
function lrstr(t1, t2, t3, t4, t5, sz, nm, ys, gr, timestr, nn, moshi, cr, bv) {
    var gongli;
    gpngli = "<b>公元：</b>" + datevalue(t1 + "/" + t2 + "/" + t3) + "  " + TimeValue(t4 + ":" + t5) + " ";
    var lr = createMultiDimArray('12');
    // 月将加在时支上顺排一圈＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    //天地定位－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－
    //计算月将－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－
    var ntstr = createMultiDimArray('2'),
    strdates,
    nlyjx;
    ntstr[1] = nstr(Math.floor(t1));
    ntstr[2] = tnstr(Math.floor(t1));
    strdates = t2 + "/" + t3 + "/" + t1 + " " + t4 + ":" + t5;
    nlyjx = datevalue(strdates);

    var yuejiang;
    yuejiang = yjsjsx(t1, nlyjx, ntstr[1], ntstr[2]);

    //计算天盘＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    var yjs, yjxs, tps = createMultiDimArray('12'),
    yjcha;
    yjs = zfs(Mid(yuejiang, 1, 1));
    var nzbstr;
    nzbstr = "子丑寅卯辰巳午未申酉戌亥";

    var tp = createMultiDimArray('12');
    var i;
    yjcha = yjs - zfs(sz);
    for (i = 1; i <= 12; i++) {
        yjxs = yjcha + i;
        if (yjxs < 1) {
            yjxs = i + yjcha + 12;
        } else if (yjxs > 12) {
            yjxs = i + yjcha - 12;
        } else {
            yjxs = i + yjcha;
        }
        tp[i] = Mid(nzbstr, yjxs, 1);
    }
    //判断贵人－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－
    var guishen = createMultiDimArray('12'),
    guistr;

    //Dim guiriganx As Integer
    var sun;
    var rgxjs, gss = createMultiDimArray('12');
    var yrg, yrz;
    yrg = Mid(ys, 1, 1);
    if (gr == "阳贵") {
        if (yrg == "甲" || yrg == "戊" || yrg == "庚") {
            rgxjs = 2;
        }
        if (yrg == "乙" || yrg == "己") {
            rgxjs = 1;
        }
        if (yrg == "丙" || yrg == "丁") {
            rgxjs = 12;
        }
        if (yrg == "壬" || yrg == "癸") {
            rgxjs = 6;
        }
        if (yrg == "辛") {
            rgxjs = 7;
        }
    } else {
        if (yrg == "甲" || yrg == "戊" || yrg == "庚") {
            rgxjs = 8;
        }
        if (yrg == "乙" || yrg == "己") {
            rgxjs = 9;
        }
        if (yrg == "丙" || yrg == "丁") {
            rgxjs = 10;
        }
        if (yrg == "壬" || yrg == "癸") {
            rgxjs = 4;
        }
        if (yrg == "辛") {
            rgxjs = 3;
        }
    }

    var u, k;
    for (u = 1; u <= 12; u++) {
        if (tp[u] == Mid(nzbstr, rgxjs, 1)) {
            break
        }
    }
    k = u;
    if (u >= 1 && u <= 5 || u == 12) {
        //If ComboBox1.Text = "阳贵" Then
        sun = "s";
        guistr = "贵螣朱六勾青空白常玄阴后";
    } else {
        sun = "n";
        guistr = "贵后阴玄常白空青勾六朱螣";
    }

    var grjs;
    grjs = 1 - zfs(tp[u]);
    //-----------------------------------------------------------------------
    for (i = 1; i <= 12; i++) {
        if (grjs + zfs(tp[i]) < 1) {
            gss[i] = grjs + zfs(tp[i]) + 12;
        } else if (grjs + zfs(tp[i]) > 12) {
            gss[i] = grjs + zfs(tp[i]) - 12;
        } else {
            gss[i] = grjs + zfs(tp[i]);
        }
        guishen[i] = Mid(guistr, gss[i], 1);

    }
    //计算天干======================================================================================================================================
    //计算用神的天干和地支差ComboBox2
    var tgstr;
    tgstr = "甲乙丙丁戊己庚辛壬癸甲乙";
    yrz = Mid(ys, 2, 1);
    var gzcha;
    gzcha = gn(yrg) - zn(yrz);

    var gzchajs;

    var tg = createMultiDimArray('12');

    for (i = 1; i <= 12; i++) {
        gzchajs = gzcha + zfs(tp[i]);
        if (gzchajs < 1) {
            gzchajs = gzcha + zfs(tp[i]) + 12;
        } else if (gzchajs > 12) {
            gzchajs = gzcha + zfs(tp[i]) - 12;
        } else {
            gzchajs = gzcha + zfs(tp[i]);
        }
        tg[i] = Mid(tgstr, gzchajs, 1);
    }
    //计算空亡＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝kwstr
    var kw = createMultiDimArray('12');
    kwshow = kwstr(zn(yrz), gn(yrg));

    for (i = 1; i <= 12; i++) {
        if (tp[i] == Mid(kwshow, 11, 1)) {
            break
        }
    }
    kw[i] = "<span style='background-color: #FFFF00;'>空</span>";
    for (u = 1; u <= 12; u++) {
        if (tp[u] == Mid(kwshow, 12, 1)) {
            break
        }
    }
    kw[u] = "<span style='background-color:#FFFF00;'>空</span>";
    for (i = 1; i <= 12; i++) {
        if (kw[i] == undefined) {
            kw[i] = "　";
        }
    }
    //计算天干起三传＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    //计算时运命＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝1、	定时：时即为天时，时支就为时。2、	定运：运即为运势，月将就为运。3、	定命：命即为人的宿命，被测者的属相就为命
    var sym = createMultiDimArray('3'),
    symq = createMultiDimArray('3');
    sym[1] = "　　　　" + sz;
    sym[2] = "　　　　" + Mid(yuejiang, 1, 1);
    sym[3] = "　　　　" + mstr(nm);
    symq[1] = "　　　" + sz;
    symq[2] = "　　　" + Mid(yuejiang, 1, 1);
    symq[3] = "　　　" + mstr(nm);
    //天干寄宫＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    var tgjg;
    if (yrg == "甲") {
        tgjg = 3;
    }
    if (yrg == "乙") {
        tgjg = 5;
    }
    if (yrg == "丙" || yrg == "戊") {
        tgjg = 6;
    }
    if (yrg == "丁" || yrg == "己") {
        tgjg = 8;
    }
    if (yrg == "庚") {
        tgjg = 9;
    }
    if (yrg == "辛") {
        tgjg = 11;
    }
    if (yrg == "壬") {
        tgjg = 12;
    }
    if (yrg == "癸") {
        tgjg = 2;
    }
    var tgszstr = createMultiDimArray('4');
    var fffas;
    tgszstr[1] = yrg;
    tgszstr[2] = tp[tgjg];
    var zt1, zt2;
    zt1 = zfs(tgszstr[2]);
    tgszstr[3] = tp[zt1];
    zt2 = zfs(tgszstr[3]);
    tgszstr[4] = tp[zt2];
    //三传特例:如果出现月将和时支相同时，则地盘地支和月将处于同一位置，这种课式叫伏吟。伏吟课起三传时用刑，即月将所刑的地支。
    if (Mid(yuejiang, 1, 1) == sz) {
        tgszstr[3] = xing(tp[zt1]);
        tgszstr[4] = xing(tgszstr[3]);
    }
    //伏吟课遇到自刑时先用月将相冲的地支，然后再用冲支所刑的地支。  '伏吟课遇到自刑时先用月将相冲的地支，然后再用冲支所刑的地支。
    fffas = tgszstr[4] + "<br>" + "<br>" + tgszstr[3] + "<br>" + "<br>" + tgszstr[2] + "<br>" + "<br>" + tgszstr[1];
    //计算地支起三传＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    var dzszstr = createMultiDimArray('4');
    var aaabs, aaabc;
    dzszstr[1] = yrz;
    var a1, a2, a3;
    a1 = zfs(dzszstr[1]);
    dzszstr[2] = tp[a1];
    a2 = zfs(dzszstr[2]);
    dzszstr[3] = tp[a2];
    a3 = zfs(dzszstr[3]);
    dzszstr[4] = tp[a3];
    if (Mid(yuejiang, 1, 1) == sz) {
        dzszstr[3] = xing(tp[a2]);
        dzszstr[4] = xing(dzszstr[3]);
    }
    aaabs = "<br>" + "　　　　　　　" + tgszstr[4] + "　　" + dzszstr[4] + "<br>" + "　　　　　　　" + tgszstr[3] + "　　" + dzszstr[3] + symq[1] + "<br>" + "　　　　　　　" + tgszstr[2] + "　　" + dzszstr[2] + symq[2] + "<br>" + "　　　　　　　" + tgszstr[1] + "　　" + dzszstr[1] + symq[3];
    aaabc = tgszstr[4] + "　　　" + dzszstr[4] + "　　　　　" + "<br>" + tgszstr[3] + "　　　" + dzszstr[3] + sym[1] + "<br>" + tgszstr[2] + "　　　" + dzszstr[2] + sym[2] + "<br>" + tgszstr[1] + "　　　" + dzszstr[1] + sym[3];
    //显示＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    var shijianstr, shijianstrr;
    shijianstr = gpngli + kwshow + "<br>" + timestr + "　<b>月将：</b>" + Mid(yuejiang, 1, 1) + "<br>" + "<b>年命：</b>" + nm + "　<b>用神：</b>" + ys + "　<b>性别：</b>" + nn + "　" + "<b>-" + gr + "-</b>" + moshi + "<br><br>";
    //shijianstrr=timestr+"　<b>月将：</b>"+Mid(yuejiang,1,1)+"<br>"+"<b>年命：</b>"+nm+"　<b>用神：</b>"+ys+"　<b>性别：</b>"+nn+ "　" +"<b>-"+gr+"-</b>"+moshi+"<br><br>" 
    if (cr != 1) {
        lr[1] = "　　　　　　　" + tg[6] + "　" + tg[7] + "　" + tg[8] + "　" + tg[9] + "<br>";
        lr[2] = "　　　　　　　" + guishen[6] + "　" + guishen[7] + "　" + guishen[8] + "　" + guishen[9] + "<br>";
        lr[3] = "　　　　　　　" + tp[6] + kw[6] + tp[7] + kw[7] + tp[8] + kw[8] + tp[9] + kw[9] + "<br>";
        lr[4] = "　　　　　　　" + "巳" + "　" + "午" + "　" + "未" + "　" + "申" + "<br>";
        lr[5] = "　" + tg[5] + "　" + guishen[5] + kw[5] + tp[5] + "　" + "辰" + "　　　　　" + "酉" + "　" + tp[10] + kw[10] + guishen[10] + "　" + tg[10] + "<br>";
        lr[11] = "　　　　　" + kw[5] + "　　　　　　　　　" + kw[10] + "<br>";
        lr[6] = "　" + tg[4] + "　" + guishen[4] + kw[4] + tp[4] + "　" + "卯" + "　　　　　" + "戌" + "　" + tp[11] + kw[11] + guishen[11] + "　" + tg[11] + "<br>";
        lr[12] = "　　　　　" + kw[4] + "　　　　　　　　　" + kw[11] + "<br>";
        lr[7] = "　　　　　　　" + "寅" + "　" + "丑" + "　" + "子" + "　" + "亥" + "<br>";
        lr[8] = "　　　　　　　" + tp[3] + kw[3] + tp[2] + kw[2] + tp[1] + kw[1] + tp[12] + kw[12] + "<br>";
        lr[9] = "　　　　　　　" + guishen[3] + "　" + guishen[2] + "　" + guishen[1] + "　" + guishen[12] + "<br>";
        lr[10] = "　　　　　　　" + tg[3] + "　" + tg[2] + "　" + tg[1] + "　" + tg[12] + "<br>";
        HTMLview1.innerHTML = "<div style='font-size:14px'>" + shijianstr + lr[1] + lr[2] + lr[3] + lr[4] + lr[5] + lr[6] + lr[7] + lr[8] + lr[9] + lr[10] + aaabs + "<br></div>";
    } else {
        shijianstr = "<b>月将：</b>" + Mid(yuejiang, 1, 1) + "<b>　年命：</b>" + nm + "　<b>用神：</b>" + ys + "　<b>性别：</b>" + nn + "　" + "<b>-" + gr + "-</b>" + "<br>" + kwshow;

        lr[1] = "<font color='#0000FF'>子</font>" + "<br>" + tp[1] + "<br>" + guishen[1] + "<br>" + tg[1];
        lr[2] = "<font color='#0000FF'>丑</font>" + "<br>" + tp[2] + "<br>" + guishen[2] + "<br>" + tg[2];
        lr[12] = "<font color='#0000FF'>亥</font>" + "<br>" + tp[12] + "<br>" + guishen[12] + "<br>" + tg[12];
        lr[3] = tg[3] + guishen[3] + tp[3] + "<font color='#0000FF'>寅</font>";
        lr[4] = tg[4] + guishen[4] + tp[4] + "<font color='#0000FF'>卯</font>";
        lr[5] = tg[5] + guishen[5] + tp[5] + "<font color='#0000FF'>辰</font>";
        lr[6] = tg[6] + "<br>" + guishen[6] + "<br>" + tp[6] + "<br>" + "<font color='#0000FF'>巳</font>";
        lr[7] = tg[7] + "<br>" + guishen[7] + "<br>" + tp[7] + "<br>" + "<font color='#0000FF'>午</font>";
        lr[8] = tg[8] + "<br>" + guishen[8] + "<br>" + tp[8] + "<br>" + "<font color='#0000FF'>未</font>";
        lr[9] = "<font color='#0000FF'>申</font>" + tp[9] + guishen[9] + tg[9];
        lr[10] = "<font color='#0000FF'>酉</font>" + tp[10] + guishen[10] + tg[10];
        lr[11] = "<font color='#0000FF'>戌</font>" + tp[11] + guishen[11] + tg[11];
        qm1(lr[1], lr[2], lr[3], lr[4], lr[5], lr[6], lr[7], lr[8], lr[9], lr[10], lr[11], lr[12], aaabc, 0, shijianstr, bv, 1);
        setTimeout(form5show, 100);
    }

    //lrstr="9999999"+yuejiang

    return savethefunction_rvar;
}

//奇门shanxiang运算函数==================================================
function qmsx(zhuan) {
    //获得时间======================================
    var nga = createMultiDimArray('10');
    var nzb = createMultiDimArray('12');
    nga[1] = "甲";
    nga[2] = "乙";
    nga[3] = "丙";
    nga[4] = "丁";
    nga[5] = "戊";
    nga[6] = "己";
    nga[7] = "庚";
    nga[8] = "辛";
    nga[9] = "壬";
    nga[10] = "癸";
    nzb[1] = "子";
    nzb[2] = "丑";
    nzb[3] = "寅";
    nzb[4] = "卯";
    nzb[5] = "辰";
    nzb[6] = "巳";
    nzb[7] = "午";
    nzb[8] = "未";
    nzb[9] = "申";
    nzb[10] = "酉";
    nzb[11] = "戌";
    nzb[12] = "亥";
    var dstr;
    var tstr;
    dstr = ComboBox12.childNodes[0].value;
    tstr = ComboBox13.childNodes[0].value;
    //计算年干支----------------------------------------------------------
    //计算年干支==================================================
    var ntstr = createMultiDimArray('2'),
    ngz,
    strdates,
    nriziss;
    var nlyjx;
    ntstr[1] = nstr(Math.floor(dstr));
    ntstr[2] = tnstr(Math.floor(dstr));
    strdates = dstr + "/" + 5 + "/" + 1 + " " + 1 + ":" + 1;
    nlyjx = datevalue(strdates);
    nriziss = nrizis(dstr, nlyjx, ntstr[1], ntstr[2]);
    //计算年干序数
    gxa = gan(nriziss);
    //计算年地支序数
    zya = zhi(nriziss);
    ngz = nga[gxa] + nzb[zya];
    if (qd.children[1].checked == True) {
        ngz = ComboBox15.childNodes[0].value;
    }
    //计算时========================================
    //计算时干支－－－－－－－－－－－－－－－－－－－
    var ksz, sz, rg, sg, sgz;
    var sgzs, sgxs;
    sz = jieguo(tstr);
    sgzs = zfsr(sz);

    rg = Mid(ngz, 1, 1);
    sgxs = sgx(rg, sgzs);
    sg = nga[sgxs];
    sgz = sg + sz;
    //计算时旬空－－－－－－－－－－－－－－－－－－－
    var ssxs, ss, xs;
    var xunk, kkk = createMultiDimArray('8'),
    xshou;
    var sgyt;
    //----------------------------------
    ssxs = sgzs - sgxs;
    if (ssxs < 0) {
        ssxs = ssxs + 12;
    } else {
        ssxs = ssxs;
    }
    if (ssxs == 0) {
        ss = sgxs;
        xs = 1;
        xunk = "(戌亥)";
        xshou = "甲子戊";
        kkk[8] = "○";
        sgyt = "戊";
    } else if (ssxs == 10) {
        ss = sgxs + 10;
        xs = 2;
        xunk = "(申酉)";
        xshou = "甲戌己";
        kkk[7] = "○";
        sgyt = "己";
    } else if (ssxs == 8) {
        ss = sgxs + 20;
        xs = 3;
        xunk = "(午未)";
        xshou = "甲申庚";
        kkk[5] = "○";
        kkk[6] = "○";
        sgyt = "庚";
    } else if (ssxs == 6) {
        ss = sgxs + 30;
        xs = 4;
        xunk = "(辰巳)";
        xshou = "甲午辛";
        kkk[4] = "○";
        sgyt = "辛";
    } else if (ssxs == 4) {
        ss = sgxs + 40;
        xs = 5;
        xunk = "(寅卯)";
        xshou = "甲辰壬";
        kkk[3] = "○";
        sgyt = "壬";
    } else {
        ss = sgxs + 50;
        xs = 6;
        xunk = "(子丑)";
        xshou = "甲寅癸";
        kkk[1] = "○";
        kkk[2] = "○";
        sgyt = "癸";
    }
    var vu;
    for (vu = 1; vu <= 8; vu++) {
        if (kkk[vu] == "○") {
            kkk[vu] = "<font color=#33CC33>〇</FONT>";
        } else {
            kkk[vu] = "　";
        }
    }

    //计算马星------------------------------------------------------   
    //Dim sgz   
    var ma = createMultiDimArray('4');
    //sgz = Mid(gzstr, 11, 1)   
    if (sz == "申" || sz == "子" || sz == "辰") {
        ma[1] = "马";

        ma[2] = "　";
        ma[3] = "　";
        ma[4] = "　";
    } else if (sz == "巳" || sz == "酉" || sz == "丑") {
        ma[1] = "　";
        ma[2] = "马";
        ma[3] = "　";
        ma[4] = "　";
    } else if (sz == "亥" || sz == "卯" || sz == "未") {
        ma[1] = "　";
        ma[2] = "　";
        ma[3] = "马";
        ma[4] = "　";
    } else {
        ma[1] = "　";
        ma[2] = "　";
        ma[3] = "　";
        ma[4] = "马";
    }

    for (uv = 1; uv <= 4; uv++) {
        if (ma[uv] == "马") {
            ma[uv] = "<font color='#FFFF00'><span style=background:#FF0000; >马</span></font>";
            break;
        }
    }
    //获得局========================================
    var dustr;
    dustr = ComboBox13.childNodes[0].value;
    justr = jieguoshu(dustr);
    ju = Math.floor(Mid(justr, 1, 1));
    var dfxstr;
    dfxstr = fxstr(dustr);
    //获得阴阳-------------------------------------------------------------------
    if (Math.floor(dustr) >= 0 && Math.floor(dustr) <= 134) {
        yinyang = "阴";
    } else if (Math.floor(dustr) >= 315 && Math.floor(dustr) <= 359) {
        yinyang = "阴";
    } else {
        yinyang = "阳";
    }

    if (ComboBox14.childNodes[0].value != "道家") {
        justr = ComboBox14.childNodes[0].value;
        ju = Math.floor(Mid(justr, 2, 1));
        //获得阴阳-------------------------------------------------------------------
        yinyang = Mid(justr, 1, 1);
    }
    //计算黄泉煞======================================dustr
    var hqs, hqb = createMultiDimArray('8');
    if (Math.floor(dustr) >= 150 && Math.floor(dustr) <= 194) {
        hqs = "辰";
        hqb[1] = "辰";
    } else if (Math.floor(dustr) >= 15 && Math.floor(dustr) <= 59) {
        hqs = "卯";
        hqb[6] = "卯";
    } else if (Math.floor(dustr) >= 240 && Math.floor(dustr) <= 284) {
        hqs = "申";
        hqb[3] = "申";
    } else if (Math.floor(dustr) >= 285 && Math.floor(dustr) <= 329) {
        hqs = "酉";
        hqb[4] = "酉";
    } else if (Math.floor(dustr) >= 105 && Math.floor(dustr) <= 149) {
        hqs = "午";
        hqb[8] = "午";
    } else if (Math.floor(dustr) >= 60 && Math.floor(dustr) <= 104) {
        hqs = "巳";
        hqb[7] = "巳";
    } else if (Math.floor(dustr) >= 195 && Math.floor(dustr) <= 239) {
        hqs = "寅";
        hqb[2] = "寅";
    } else if (Math.floor(dustr) >= 330 && Math.floor(dustr) <= 359) {
        hqs = "亥";
        hqb[5] = "亥";
    } else {
        hqs = "亥";
        hqb[5] = "亥";
    }
    for (i = 1; i <= 8; i++) {
        if (hqb[i] == undefined) {
            hqb[i] = "　";
        } else {
            hqb[i] = "<font color='#FFFF00'><span style='background-color: #000000'>" + hqb[i] + "</span></font>";
        }
    }
    //计算直符直使＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    var zf = createMultiDimArray('9');
    var zs = createMultiDimArray('9');
    zf[1] = "蓬";
    zf[2] = "芮";
    zf[3] = "冲";
    zf[4] = "辅";
    zf[5] = "禽";
    zf[6] = "心";
    zf[7] = "柱";
    zf[8] = "任";
    zf[9] = "英";
    zs[1] = "休";
    zs[2] = "死";
    zs[3] = "伤";
    zs[4] = "杜";
    zs[5] = "中";
    zs[6] = "开";
    zs[7] = "惊";
    zs[8] = "生";
    zs[9] = "景";

    var zfzss;
    zfzss = zfzs(ju, xs, yinyang);
    if (zfzss == 0) {
        zfzss = 9;
    }
    zfstr = zf[zfzss];
    zsstr = zs[zfzss];
    //计算地盘仪－－－－－－－－－－－－－－－－－－
    var d = createMultiDimArray('9');
    d[1] = "戊";
    d[2] = "己";
    d[3] = "庚";
    d[4] = "辛";
    d[5] = "壬";
    d[6] = "癸";
    d[7] = "丁";
    d[8] = "丙";
    d[9] = "乙";
    var y, yi, dsx, i;
    var dgs = createMultiDimArray('9');
    if (yinyang == "阳") {
        for (y = 1; y <= 9; y++) {
            if (y - ju + 1 < 1) {
                yi = (y - ju + 1) + 9;
            } else {
                yi = y - ju + 1;
            }
            dgs[y] = d[yi];
        }
    } else {
        for (y = 1; y <= 9; y++) {
            if (ju - y + 1 < 1) {
                yi = (ju - y + 1) + 9;
            } else {
                yi = ju - y + 1;
            }
            dgs[y] = d[yi];
        }
    }

    //Dim f12 As New Form12
    //计算dsx---------------------------------------
    var dsxstr, sgy;
    dsxstr = Mid("163468725", zfzss, 1);
    dsx = Math.floor(dsxstr);
    //计算直符落宫－－－－－－－－－－－－－－－－－
    //判断是何干
    var sgs;
    sgs = sgxs;
    var sgyd;
    if (sgs == 1) {
        if (xs == 1) {
            sgy = "戊";
            sgyd = "戊";
        } else if (xs == 2) {
            sgy = "己";
            sgyd = "己";
        } else if (xs == 3) {
            sgy = "庚";
            sgyd = "庚";
        } else if (xs == 4) {
            sgy = "辛";
            sgyd = "辛";
        } else if (xs == 5) {
            sgy = "壬";
            sgyd = "壬";
        } else {
            sgy = "癸";
            sgyd = "癸";
        }
    } else {
        sgy = nga[sgs];
    }
    var gs;
    for (gs = 1; gs <= 9; gs++) {
        if (dgs[gs] == sgy) {
            break
        }
    }
    //计算天盘星和天盘仪－－－－－－－－－－－－－－－－－－－－－－－
    //排星盘和天仪
    var td = createMultiDimArray('8');
    td[1] = dgs[1];
    td[2] = dgs[8];
    td[3] = dgs[3];
    td[4] = dgs[4];
    td[5] = dgs[9];
    td[6] = dgs[2];
    td[7] = dgs[7];
    td[8] = dgs[6];

    //排星盘和天仪
    var tygs = createMultiDimArray('8');
    var xinjs;
    var pgs;
    var pgstr;
    pgstr = Mid("163468725", gs, 1);
    pgs = Math.floor(pgstr);
    //-------------------------
    if (pgs - dsx + 1 < 1) {
        xinjs = pgs - dsx + 1 + 8;
    } else {
        xinjs = pgs - dsx + 1;
    }
    var xin = createMultiDimArray('9');
    var xings = createMultiDimArray('9');
    xin[1] = "蓬";
    xin[2] = "任";
    xin[3] = "冲";
    xin[4] = "辅";
    xin[9] = " ";
    xin[5] = "英";
    xin[6] = "芮";
    xin[7] = "柱";
    xin[8] = "心";
    var x;
    var xys;
    for (x = 1; x <= 8; x++) {
        if (x - xinjs + 1 < 1) {
            xys = (x - xinjs + 1) + 8;
        } else {
            xys = x - xinjs + 1;
        }
        xings[x] = xin[xys];
        tygs[x] = td[xys];
    }
    //求直使落宫：============================================================
    var mengs = createMultiDimArray('9');
    var mens;
    var sgxsm;
    var menjs;
    var menjsx;
    if (sgxs == 1 || sgxs == 10) {
        sgxsm = 1;
    } else {
        sgxsm = sgxs;
    }
    if (yinyang == "阳") {
        menjsx = Mid("123456789", sgxsm, 1);
    } else {
        menjsx = Mid("198765432", sgxsm, 1);
    }
    menjs = Math.floor(menjsx);
    for (i = 1; i <= 9; i++) {
        if (i - menjs + 1 < 1) {
            mens = (i - menjs + 1) + 9;
        } else {
            mens = i - menjs + 1;
        }
        mengs[i] = zs[mens];
    }
    var zsgs;
    for (zsgs = 1; zsgs <= 9; zsgs++) {
        if (mengs[zsgs] == zsstr) {
            break
        }
    }
    // End If
    var zsgsc;
    zsgsc = zsgs;

    var pdsx;
    var zspgstr;
    zspgstr = Mid("163468725", zsgs, 1);
    pdsx = Math.floor(zspgstr);
    //求排宫法门********************************
    //排转盘的暗干--------------------------------------------
    var zag = createMultiDimArray('8');
    var pmen = createMultiDimArray('8');
    var pmengs = createMultiDimArray('8'),
    kpmengs = createMultiDimArray('8');
    var pmens;
    var m;
    pmen[1] = "休";
    pmen[2] = "生";
    pmen[3] = "伤";
    pmen[4] = "杜";
    pmen[5] = "景";
    pmen[6] = "死";
    pmen[7] = "惊";
    pmen[8] = "开";
    var pmenjs;
    if (pdsx - dsx > 0) {
        pmenjs = pdsx - dsx;
    } else {
        pmenjs = pdsx - dsx + 8;
    }

    for (m = 1; m <= 8; m++) {
        if (m - pmenjs > 0) {
            pmens = m - pmenjs;
        } else {
            pmens = m - pmenjs + 8;
        }
        pmengs[m] = pmen[pmens];
        kpmengs[m] = pmen[pmens];
    }
    //==================================
    //求天盘8神--------------------------------------------------
    //求天盘8神--------------------------------------------------
    var ts = createMultiDimArray('8');
    var tss;
    var tsjs;
    var tsgs = createMultiDimArray('8');
    ts[1] = "符";
    ts[2] = "蛇";
    ts[3] = "阴";
    ts[4] = "六";
    ts[5] = "白";
    ts[6] = "玄";
    ts[7] = "地";
    ts[8] = "天";

    tsjs = pgs;

    if (yinyang == "阳") {
        for (i = 1; i <= 8; i++) {
            if (i - tsjs + 1 < 1) {
                tss = (i - tsjs + 1) + 8;
            } else {
                tss = i - tsjs + 1;
            }
            tsgs[i] = ts[tss];
        }

    } else {

        for (i = 1; i <= 8; i++) {
            if (tsjs - i + 1 < 1) {
                tss = (tsjs - i + 1) + 8;
            } else {
                tss = tsjs - i + 1;
            }
            tsgs[i] = ts[tss];
        }
    }
    //计算暗干－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－
    var ags = createMultiDimArray('9'),
    ad = createMultiDimArray('9');
    //计算时干序数＝＝＝＝＝＝＝＝＝＝＝＝＝
    var asgxs;

    //判断时干是否和直使宫地盘奇仪一样，如果是，时干放入中宫＝＝＝＝
    if (zsgs == 5 && sgy != dgs[zsgs]) {
        zsgs = 2;
    }
    if (sgy == dgs[zsgs] || sg == "癸") {
        zsgs = 5;
    }
    if (zfstr == "禽") {
        zsgs = 5;
    }
    //计算时宫差＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    var sgcha, shiys;
    if (yinyang == "阳") {
        if (tsgs[6] != "符" && tygs[1] == dgs[1]) {
            sgy = Mid(xshou, 3, 1);
        }
        if (Mid(xshou, 3, 1) == dgs[5] || sgy == dgs[5]) {
            sgy = dgs[2];
        }
        if (sgy == dgs[2] && sg == Mid(xshou, 3, 1)) {
            sgy = dgs[2];
        }
        asgxs = agys(sgy);
        sgcha = asgxs - zsgs;
        if (sgcha < 0) {
            sgcha = sgcha + 9;
        }
        ad[1] = "戊";
        ad[2] = "己";
        ad[3] = "庚";
        ad[4] = "辛";
        ad[5] = "壬";
        ad[6] = "癸";
        ad[7] = "丁";
        ad[8] = "丙";
        ad[9] = "乙";
    } else {
        if (tsgs[6] != "符" && tygs[1] == dgs[1]) {
            sgy = Mid(xshou, 3, 1);
        }
        if (Mid(xshou, 3, 1) == dgs[5] || sgy == dgs[5]) {
            sgy = dgs[2];
        }
        if (sgy == dgs[2] && sg == Mid(xshou, 3, 1)) {
            sgy = dgs[2];
        }
        asgxs = agyss(sgy);
        sgcha = asgxs - zsgs;
        if (sgcha < 0) {
            sgcha = sgcha + 9;
        }
        ad[1] = "戊";
        ad[2] = "乙";
        ad[3] = "丙";
        ad[4] = "丁";
        ad[5] = "癸";
        ad[6] = "壬";
        ad[7] = "辛";
        ad[8] = "庚";
        ad[9] = "己";
    }
    //排出各宫暗干  1-----------------------------------------
    var a;
    for (a = 1; a <= 9; a++) {
        shiys = sgcha + a;
        if (shiys > 9) {
            shiys = shiys - 9;
        }
        ags[a] = ad[shiys];
    }
    //dao排宫法暗干-------------------------------------------------
    //If jumoxing = "道家局" Then
    //计算时干的次序数
    var sgcxs;
    if (sg == "甲") {
        sg = sgyd;
    }
    for (sgcxs = 1; sgcxs <= 8; sgcxs++) {
        if (sg == td[sgcxs]) {
            break
        }
    }
    if (sgcxs == 9) {
        td[1] = dgs[1];
        td[2] = dgs[8];
        td[3] = dgs[3];
        td[4] = dgs[4];
        td[5] = dgs[9];
        td[6] = dgs[5];
        td[7] = dgs[7];
        td[8] = dgs[6];
        sgcxs = 6;
    }
    //判断如果sgy为dgs(5) 那么sgy=dgs()
    //asgxs = agys(sgy)
    sgcha = sgcxs - pdsx;
    if (sgcha < 0) {
        sgcha = sgcha + 8;
    }

    for (a = 1; a <= 8; a++) {
        shiys = sgcha + a;
        if (shiys > 8) {
            shiys = shiys - 8;
        }
        zag[a] = td[shiys];
    }

    //将盘排整齐------------------------------------------------------------------------------
    var zty = createMultiDimArray('8');
    var qxy = createMultiDimArray('8');
    // Dim k, sgcxs, q
    var dty = createMultiDimArray('8');
    for (k = 1; k <= 8; k++) {
        if (xings[k] == "芮") {
            break
        }
    }
    qxy[k] = "禽";
    zty[k] = dgs[5];

    for (q = 1; q <= 8; q++) {
        if (ags[q] == dgs[2]) {
            dty[q] = dgs[5];
        } else {
            dty[q] = "　";
        }
    }
    if (sgcxs == 6) {
        dty[6] = dgs[2];
    }
    if (k == 1) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 2) {
        qxy[1] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[1] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 3) {
        qxy[2] = "　";
        qxy[1] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[1] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 4) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[1] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[1] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 5) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[1] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[1] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 6) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[1] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[1] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 7) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[1] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[1] = "　";
        zty[8] = "　";
    } else {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[1] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[1] = "　";
    }
    //中门转换为死门
    if (zsstr == "中") {
        zsstr = "死";
    }
    //判断转排暗干还是飞排暗干============================================================
    //Dim pag
    var py1, py2, py3, py4, py5;
    //判断天地干是否相同
    if (tygs[1] == dgs[1] || ags[1] == dgs[1] || ags[1] == tygs[1] || zag[1] == dgs[1] || zag[1] == tygs[1]) {
        py1 = 2;
    } else {
        py1 = 0;
    }
    //判断直使落宫的干与时干是否相同 
    //判断直使落宫
    if (sg == "甲") {
        sg = sgyd;
    }
    //if zfstr="禽" then zsgsc=5
    if (dgs[zsgsc] == sg && tygs[1] == dgs[1]) {
        py2 = 1;
    } else {
        py2 = 0;
    }
    //判断直使落宫的干与旬首是否相同
    if (dgs[zsgsc] == Right(xshou, 1) && tygs[1] == dgs[1]) {
        py3 = 1;
    } else {
        py3 = 0;
    }
    //判断直符是否落2宫
    if (tsgs[6] == "符" && py2 == 1 || py3 == 1) {
        py4 = 1;
    } else {
        py4 = 0;
    }
    py5 = py1 + py2 + py3 + py4;
    //显示============================================ 
    var yansee;
    yansee = "　　<span style='background-color:#FF0000'>刑</span><span style='background-color: #ffff00'>墓</span><font color='#637B9C'>　白云奇门</font>";
    //数据初始化======================================================
    var tygsa = createMultiDimArray('8'),
    dgsa = createMultiDimArray('8'),
    ztya = createMultiDimArray('8');
    for (i = 1; i <= 8; i++) {
        tygsa[i] = tygs[i];
        ztya[i] = zty[i];
    }
    dgsa[1] = dgs[1];
    dgsa[2] = dgs[8];
    dgsa[3] = dgs[3];
    dgsa[4] = dgs[4];
    dgsa[5] = dgs[9];
    dgsa[6] = dgs[2];
    dgsa[7] = dgs[7];
    dgsa[8] = dgs[6];
    dgsa[9] = dgs[5];
    var pmengsa = createMultiDimArray('8');
    for (i = 1; i <= 8; i++) {
        pmengsa[i] = kpmengs[i];
        pmengs[i] = mkz(kpmengs[i], i);
    }
    for (i = 1; i <= 9; i++) {
        //tygsa(i)=tygs(i)
        //tygsb(i)=tygs(i)
        //tygsc(i)=tygs(i)
        //tygsd(i)=tygs(i)
        //tygse(i)=tygs(i)
        //刑=============================
        tygs[i] = jxkza(tygs[i], i);
        dgs[i] = jxkza2(dgs[i], i);
        zty[i] = jxkza(zty[i], i);
        //冲============================
        //tygs(i)=chong(tygs(i),i)
        //dgs(i)=chong2(dgs(i),i)  
        //zty(i)=chong(zty(i),i)  
        //破============================
        //tygs(i)=po(tygs(i),i)
        //dgs(i)=po2(dgs(i),i)  
        //zty(i)=po(zty(i),i)  
        //害============================
        //tygs(i)=hai(tygs(i),i)
        //dgs(i)=hai2(dgs(i),i)  
        //zty(i)=hai(zty(i),i) 
        //鬼============================
        //tygs(i)=guis(tygs(i),i)
        //dgs(i)=guis2(dgs(i),i)  
        //zty(i)=guis(zty(i),i) 
        //墓============================
        tygs[i] = mus(tygs[i], i);
        dgs[i] = mus2(dgs[i], i);
        zty[i] = mus(zty[i], i);
        //败============================
        //tygs(i)=bai(tygs(i),i)
        //dgs(i)=bai2(dgs(i),i)  
        //zty(i)=bai(zty(i),i)
    }
    //================================================
    var z = createMultiDimArray('8'),
    a = createMultiDimArray('8'),
    d = createMultiDimArray('8'),
    w = createMultiDimArray('8'),
    shu,
    s,
    pai = createMultiDimArray('7');
    z[1] = tsgs[1] + "<br>" + tygs[1] + zty[1] + "　" + xings[1] + "<br>" + dgs[1] + "　" + "<i>" + hqb[1] + "</i>" + pmengs[1];
    z[2] = tsgs[2] + "<br>" + tygs[2] + zty[2] + "　" + xings[2] + "<br>" + dgs[8] + "　" + "<i>" + hqb[2] + "</i>" + pmengs[2];
    z[3] = tsgs[3] + "<br>" + tygs[3] + zty[3] + "　" + xings[3] + "<br>" + dgs[3] + "　" + "<i>" + hqb[3] + "</i>" + pmengs[3];
    z[4] = tsgs[4] + "<br>" + tygs[4] + zty[4] + "　" + xings[4] + "<br>" + dgs[4] + "　" + "<i>" + hqb[4] + "</i>" + pmengs[4];
    z[5] = tsgs[5] + "<br>" + tygs[5] + zty[5] + "　" + xings[5] + "<br>" + dgs[9] + "　" + "<i>" + hqb[5] + "</i>" + pmengs[5];
    z[6] = tsgs[6] + "<br>" + tygs[6] + zty[6] + "　" + xings[6] + "<br>" + dgs[2] + dgs[5] + "<i>" + hqb[6] + "</i>" + pmengs[6];
    z[7] = tsgs[7] + "<br>" + tygs[7] + zty[7] + "　" + xings[7] + "<br>" + dgs[7] + "　" + "<i>" + hqb[7] + "</i>" + pmengs[7];
    z[8] = tsgs[8] + "<br>" + tygs[8] + zty[8] + "　" + xings[8] + "<br>" + dgs[6] + "　" + "<i>" + hqb[8] + "</i>" + pmengs[8];
    if (py5 < 2) {
        for (q = 1; q <= 8; q++) {
            if (zag[q] == dgsa[6]) {
                dty[q] = dgsa[9];
            } else if (zag[q] == dgsa[9]) { //#808080
                dty[q] = dgsa[6];
            } else {
                dty[q] = "　";
            }
        }
        a[1] = zag[1] + dty[1];
        a[2] = zag[2] + dty[2];
        a[3] = zag[3] + dty[3];
        a[4] = zag[4] + dty[4];
        a[5] = zag[5] + dty[5];
        a[6] = dty[6] + zag[6];
        a[7] = dty[7] + zag[7];
        a[8] = dty[8] + zag[8];
    } else {
        for (q = 1; q <= 8; q++) {
            dty[q] = "　";
        }
        a[1] = ags[1] + dty[1];
        a[2] = ags[8] + dty[2];
        a[3] = ags[3] + dty[3];
        a[4] = ags[4] + dty[4];
        a[5] = ags[9] + dty[5];
        a[6] = dty[6] + ags[2];
        a[7] = dty[7] + ags[7];
        a[8] = dty[8] + ags[6];
    }
    var paid;
    paid = "</br>" + "<table width='98%' border='0'  id='table1' cellspacing='0' cellpadding='0' bordercolor='#333333' data-table='3'><tr>" 
    + "<td align='left' width='44' rowspan='2' colspan='2'>" + "<p align='center'>" + ma[3] + "</td><td align='center' width='70' >" + "</td><td align='center' width='70'>" + a[5] + "</td>" 
    + "<td align='center' width='70' ></td><td align='center' width='70' rowspan='2' colspan='2'>" + "<p align='center'>" + ma[4] + "</td></tr><tr>" 
    + "<td align='center' width='70'>" + kkk[4] + "</td>" 
    + "<td align='center' width='70'>" + kkk[5] + "</td><td align='center' width='70'>" + kkk[6] + "</td></tr><tr>" 
    + "<td align='center' width='22' >" + a[4] + "</td><td align='left' width='24'>" + kkk[4] + "</td>" 
    + "<td width='70' style='border-left:1px solid #808080; border-top:1px solid #808080; padding:3px'>" + z[4] + "</td>" 
    + "<td width='70' style='border-left:1px solid #808080; border-right:1px solid #808080; border-top:1px solid #808080; padding:3px'>" + z[5] + "</td>" 
    + "<td width='70' style='border-right:1px solid #808080; border-top:1px solid #808080; padding:3px'>" + z[6] + "</td>" 
    + "<td align='center'  width='36'>" + kkk[7] + "</td>" 
    + "<td align='center' width='24'>" + a[6] + "</td></tr><tr><td align='center' width='22'>" + a[3] + "</td>" 
    + "<td align='left' width='24'>" + kkk[3] + "</td>" 
    + "<td width='70' style='border-left:1px solid #808080; border-top:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + z[3] + "</td>" 
    + "<td width='70' style='border: 1px solid #808080; padding-left:3px'><br><br></td>" 
    + "<td width='70' style='border-right:1px solid #808080; border-top:1px solid #808080; border-bottom:1px solid #808080; padding:3px'>" + z[7] + "</td>" 
    + "<td align='center'  width='36'>" + kkk[7] + "</td><td align='center' width='24'>" + a[7] + "</td></tr><tr><td align='center' width='22'>" + a[2] + "</td>" 
    + "<td align='left' width='24' >" + kkk[3] + "</td>" 
    + "<td width='70' style='border-left:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + z[2] + "</td>" 
    + "<td width='70' style='border-left:1px solid #808080; border-right:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + z[1] + "</td>" 
    + "<td width='70' style='border-right:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + z[8] + "</td>" 
    + "<td align='center'  width='36'>" + kkk[8] + "</td>" 
    + "<td align='center' width='24'>" + a[8] + "</td></tr><tr>" 
    + "<td align='left' width='44' rowspan='2' colspan='2'><p align='center'>" + ma[1] + "</td><td align='center' width='70'>" + kkk[2] + "</td>" 
    + "<td align='center' width='70'>" + kkk[1] + "</td>" 
    + "<td align='center' width='70'>" + kkk[8] + "</td><td align='right' rowspan='2' colspan='2'>" + "<p align='center'>" + ma[2] + "</td></tr><tr><td align='center' width='70' ></td>" 
    + "<td align='center' width='70'>" + a[1] + "</td><td align='center' width='70' ></td></tr></table><br>";
    if (zhuan == 1) {
        var zfa = createMultiDimArray('8'),
        afa = createMultiDimArray('8'),
        dfa = createMultiDimArray('8'),
        wfa = createMultiDimArray('8'),
        s,
        pai = createMultiDimArray('8'),
        shu;
        var pm = createMultiDimArray('8'),
        ty = createMultiDimArray('8'),
        dg = createMultiDimArray('9'),
        zt = createMultiDimArray('8');
        for (s = 1; s <= 7; s++) {
            for (i = 1; i <= 8; i++) {
                shu = i + s;
                if (shu > 8) {
                    shu = i + 1 - 9 + s;
                }
                pm[i] = mkz(pmengsa[i], shu);
                //刑=============================
                ty[i] = jxkza(tygsa[i], shu);
                zt[i] = jxkza(ztya[i], shu);
                dg[9] = jxkza(dgsa[9], shu);
                dg[i] = jxkza(dgsa[i], shu);
                //冲============================
                //ty(i)=chong(ty(i),shu)  
                //zt(i)=chong(zt(i),shu)  
                //dg(i)=chong(dg(i),shu)
                //dg(9)=chong(dg(9),shu)
                //破============================
                //ty(i)=po(ty(i),shu) 
                //zt(i)=po(zt(i),shu)  
                //dg(i)=po(dg(i),shu)
                //dg(9)=po(dg(9),shu)
                //害============================
                //ty(i)=hai(ty(i),shu) 
                //zt(i)=hai(zt(i),shu) 
                //dg(i)=hai(dg(i),shu) 
                //dg(9)=hai(dg(9),shu) 
                //鬼============================
                //ty(i)=guis(ty(i),shu)
                //zt(i)=guis(zt(i),shu)
                //dg(i)=guis(dg(i),shu)
                //dg(9)=guis(dg(9),shu)
                //墓============================
                ty[i] = mus(ty[i], shu);
                zt[i] = mus(zt[i], shu);
                dg[i] = mus(dg[i], shu);
                dg[9] = mus(dg[9], shu);
                //败============================
                //ty(i)=bai(ty(i),shu)  
                //zt(i)=bai(zt(i),shu)
                //dg(i)=bai(dg(i),shu)
                //dg(9)=bai(dg(9),shu)    
                zfa[1] = tsgs[1] + "<br>" + ty[1] + zt[1] + "　" + xings[1] + "<br>" + dg[1] + "　　" + pm[1];
                zfa[2] = tsgs[2] + "<br>" + ty[2] + zt[2] + "　" + xings[2] + "<br>" + dg[2] + "　　" + pm[2];
                zfa[3] = tsgs[3] + "<br>" + ty[3] + zt[3] + "　" + xings[3] + "<br>" + dg[3] + "　　" + pm[3];
                zfa[4] = tsgs[4] + "<br>" + ty[4] + zt[4] + "　" + xings[4] + "<br>" + dg[4] + "　　" + pm[4];
                zfa[5] = tsgs[5] + "<br>" + ty[5] + zt[5] + "　" + xings[5] + "<br>" + dg[5] + "　　" + pm[5];
                zfa[6] = tsgs[6] + "<br>" + ty[6] + zt[6] + "　" + xings[6] + "<br>" + dg[6] + dg[9] + "　" + pm[6];
                zfa[7] = tsgs[7] + "<br>" + ty[7] + zt[7] + "　" + xings[7] + "<br>" + dg[7] + "　　" + pm[7];
                zfa[8] = tsgs[8] + "<br>" + ty[8] + zt[8] + "　" + xings[8] + "<br>" + dg[8] + "　　" + pm[8];
                if (py5 < 2) {
                    afa[1] = zag[1] + dty[1];
                    afa[2] = zag[2] + dty[2];
                    afa[3] = zag[3] + dty[3];
                    afa[4] = zag[4] + dty[4];
                    afa[5] = zag[5] + dty[5];
                    afa[6] = dty[6] + zag[6];
                    afa[7] = dty[7] + zag[7];
                    afa[8] = dty[8] + zag[8];
                } else {
                    afa[1] = ags[1] + dty[1];
                    afa[2] = ags[8] + dty[2];
                    afa[3] = ags[3] + dty[3];
                    afa[4] = ags[4] + dty[4];
                    afa[5] = ags[9] + dty[5];
                    afa[6] = dty[6] + ags[2];
                    afa[7] = dty[7] + ags[7];
                    afa[8] = dty[8] + ags[6];
                }
                wfa[shu] = afa[i];
                dfa[shu] = zfa[i];
            }

            pai[s] = "<br>【顺转" + s + "宫】" + "</br>" + "<table width='98%' border='0'  id='table1' cellspacing='0' cellpadding='0' bordercolor='#333333' data-table='4'><tr>" 

            + "<td align='left' width='44' rowspan='2' colspan='2'>" + "<p align='center'>" + ma[3] + "</td><td align='center' width='70' >" + "</td><td align='center' width='70'>" + wfa[5] + "</td>" 
            + "<td align='center' width='70' ></td><td align='center' width='70' rowspan='2' colspan='2'>" + "<p align='center'>" + ma[4] + "</td></tr><tr>" 
            + "<td align='center' width='70'>" + kkk[4] + "</td>" 
            + "<td align='center' width='70'>" + kkk[5] + "</td><td align='center' width='70'>" + kkk[6] + "</td></tr><tr>" 
            + "<td align='center' width='22' >" + wfa[4] + "</td><td align='left' width='24'>" + kkk[4] + "</td>" 
            + "<td width='70' style='border-left:1px solid #808080; border-top:1px solid #808080; padding:3px;'>" + dfa[4] + "</td>" 
            + "<td width='70' style='border-left:1px solid #808080; border-right:1px solid #808080; border-top:1px solid #808080; padding:3px;'>" + dfa[5] + "</td>" 
            + "<td width='70' style='border-right:1px solid #808080; border-top:1px solid #808080; padding:3px;'>" + dfa[6] + "</td>" 
            + "<td align='center'  width='36'>" + kkk[7] + "</td>" 
            + "<td align='center' width='24'>" + wfa[6] + "</td></tr><tr><td align='center' width='22'>" + wfa[3] + "</td>" 
            + "<td align='left' width='24'>" + kkk[3] + "</td>" 
            + "<td width='70' style='border-left:1px solid #808080; border-top:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + dfa[3] + "</td>" 
            + "<td width='70' style='border: 1px solid #808080; padding-left:3px'><br><br></td>" 
            + "<td width='70' style='border-right:1px solid #808080; border-top:1px solid #808080; border-bottom:1px solid #808080; padding:3px'>" + dfa[7] + "</td>" 
            + "<td align='center'  width='36'>" + kkk[7] + "</td><td align='center' width='24'>" + wfa[7] + "</td></tr><tr><td align='center' width='22'>" + wfa[2] + "</td>" 
            + "<td align='left' width='24' >" + kkk[3] + "</td>" 
            + "<td width='70' style='border-left:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + dfa[2] + "</td>" 
            + "<td width='70' style='border-left:1px solid #808080; border-right:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + dfa[1] + "</td>" 
            + "<td width='70' style='border-right:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + dfa[8] + "</td>" 
            + "<td align='center'  width='36'>" + kkk[8] + "</td>" 
            + "<td align='center' width='24'>" + wfa[8] + "</td></tr><tr>" 
            + "<td align='left' width='44' rowspan='2' colspan='2'><p align='center'>" + ma[1] + "</td><td align='center' width='70'>" + kkk[2] + "</td>" 
            + "<td align='center' width='70'>" + kkk[1] + "</td>" 
            + "<td align='center' width='70'>" + kkk[8] + "</td><td align='right' rowspan='2' colspan='2'>" + "<p align='center'>" + ma[2] + "</td></tr><tr><td align='center' width='70' ></td>" 
            + "<td align='center' width='70'>" + wfa[1] + "</td><td align='center' width='70' ></td></tr></table><br>";

        }
        var zhuanstr;
        zhuanstr = paid + pai[1] + pai[2] + pai[3] + pai[4] + pai[5] + pai[6] + pai[7];
    } else {
        zhuanstr = "";
    }
    //显示==========================
    var f = createMultiDimArray('3');
    f[0] = "<b>干支:</b>" + ngz + "." + sgz;
    f[1] = "<b>直符:</b>" + zfstr;
    f[2] = "<b>直使:</b>" + zsstr;
    f[3] = "<b>山向奇门:</b>" + yinyang + CStr(ju) + "<b>局</b>" + "　" + dfxstr + "<br>" + "<b>黄泉为:</b>" + hqs + yansee;

    //显示==============================================
    HTMLview1.innerHTML = "<div><div style='padding:2px;margin:0 auto; width:308px; overflow:hidden;font-size:14px'>" + f[0] + "　" + f[1] + "　" + f[2] + "<br>" + f[3] + "<br>" + zhuanstr + "<br><br><br></div></div>";
    return savethefunction_rvar;
}
//====================================================
function fxstr(dushu) {
    if (dushu == "0") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "1") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "2") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "3") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "4") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "5") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "6") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "7") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "8") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "9") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "10") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "11") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "12") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "13") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "14") {
        savethefunction_rvar = dushu + "度" + "丁山癸向";
    }
    if (dushu == "15") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "16") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "17") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "18") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "19") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "20") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "21") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "22") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "23") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "24") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "25") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "26") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "27") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "28") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "29") {
        savethefunction_rvar = dushu + "度" + "未山丑向";
    }
    if (dushu == "30") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "31") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "32") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "33") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "34") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "35") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "36") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "37") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "38") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "39") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "40") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "41") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "42") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "43") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "44") {
        savethefunction_rvar = dushu + "度" + "坤山艮向";
    }
    if (dushu == "45") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "46") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "47") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "48") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "49") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "50") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "51") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "52") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "53") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "54") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "55") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "56") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "57") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "58") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "59") {
        savethefunction_rvar = dushu + "度" + "申山寅向";
    }
    if (dushu == "60") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "61") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "62") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "63") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "64") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "65") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "66") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "67") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "68") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "69") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "70") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "71") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "72") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "73") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "74") {
        savethefunction_rvar = dushu + "度" + "庚山甲向";
    }
    if (dushu == "75") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "76") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "77") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "78") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "79") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "80") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "81") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "82") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "83") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "84") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "85") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "86") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "87") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "88") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "89") {
        savethefunction_rvar = dushu + "度" + "酉山卯向";
    }
    if (dushu == "90") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "91") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "92") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "93") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "94") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "95") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "96") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "97") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "98") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "99") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "100") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "101") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "102") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "103") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "104") {
        savethefunction_rvar = dushu + "度" + "辛山乙向";
    }
    if (dushu == "105") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "106") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "107") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "108") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "109") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "110") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "111") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "112") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "113") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "114") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "115") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "116") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "117") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "118") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "119") {
        savethefunction_rvar = dushu + "度" + "戌山辰向";
    }
    if (dushu == "120") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "121") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "122") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "123") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "124") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "125") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "126") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "127") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "128") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "129") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "130") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "131") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "132") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "133") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "134") {
        savethefunction_rvar = dushu + "度" + "乾山巽向";
    }
    if (dushu == "135") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "136") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "137") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "138") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "139") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "140") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "141") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "142") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "143") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "144") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "145") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "146") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "147") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "148") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "149") {
        savethefunction_rvar = dushu + "度" + "亥山巳向";
    }
    if (dushu == "150") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "151") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "152") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "153") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "154") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "155") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "156") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "157") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "158") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "159") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "160") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "161") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "162") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "163") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "164") {
        savethefunction_rvar = dushu + "度" + "壬山丙向";
    }
    if (dushu == "165") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "166") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "167") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "168") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "169") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "170") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "171") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "172") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "173") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "174") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "175") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "176") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "177") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "178") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "179") {
        savethefunction_rvar = dushu + "度" + "子山午向";
    }
    if (dushu == "180") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "181") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "182") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "183") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "184") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "185") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "186") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "187") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "188") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "189") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "190") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "191") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "192") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "193") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "194") {
        savethefunction_rvar = dushu + "度" + "癸山丁向";
    }
    if (dushu == "195") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "196") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "197") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "198") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "199") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "200") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "201") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "202") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "203") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "204") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "205") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "206") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "207") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "208") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "209") {
        savethefunction_rvar = dushu + "度" + "丑山未向";
    }
    if (dushu == "210") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "211") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "212") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "213") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "214") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "215") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "216") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "217") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "218") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "219") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "220") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "221") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "222") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "223") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "224") {
        savethefunction_rvar = dushu + "度" + "艮山坤向";
    }
    if (dushu == "225") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "226") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "227") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "228") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "229") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "230") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "231") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "232") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "233") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "234") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "235") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "236") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "237") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "238") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "239") {
        savethefunction_rvar = dushu + "度" + "寅山申向";
    }
    if (dushu == "240") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "241") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "242") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "243") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "244") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "245") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "246") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "247") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "248") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "249") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "250") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "251") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "252") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "253") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "254") {
        savethefunction_rvar = dushu + "度" + "甲山庚向";
    }
    if (dushu == "255") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "256") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "257") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "258") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "259") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "260") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "261") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "262") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "263") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "264") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "265") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "266") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "267") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "268") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "269") {
        savethefunction_rvar = dushu + "度" + "卯山酉向";
    }
    if (dushu == "270") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "271") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "272") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "273") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "274") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "275") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "276") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "277") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "278") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "279") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "280") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "281") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "282") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "283") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "284") {
        savethefunction_rvar = dushu + "度" + "乙山辛向";
    }
    if (dushu == "285") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "286") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "287") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "288") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "289") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "290") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "291") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "292") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "293") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "294") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "295") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "296") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "297") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "298") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "299") {
        savethefunction_rvar = dushu + "度" + "辰山戌向";
    }
    if (dushu == "300") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "301") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "302") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "303") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "304") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "305") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "306") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "307") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "308") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "309") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "310") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "311") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "312") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "313") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "314") {
        savethefunction_rvar = dushu + "度" + "巽山乾向";
    }
    if (dushu == "315") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "316") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "317") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "318") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "319") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "320") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "321") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "322") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "323") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "324") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "325") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "326") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "327") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "328") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "329") {
        savethefunction_rvar = dushu + "度" + "巳山亥向";
    }
    if (dushu == "330") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "331") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "332") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "333") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "334") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "335") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "336") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "337") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "338") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "339") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "340") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "341") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "342") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "343") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "344") {
        savethefunction_rvar = dushu + "度" + "丙山壬向";
    }
    if (dushu == "345") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "346") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "347") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "348") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "349") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "350") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "351") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "352") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "353") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "354") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "355") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "356") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "357") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "358") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    if (dushu == "359") {
        savethefunction_rvar = dushu + "度" + "午山子向";
    }
    return savethefunction_rvar;
}

function jieguo(dushu) {
    if (dushu == "0") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "1") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "2") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "3") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "4") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "5") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "6") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "7") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "8") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "9") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "10") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "11") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "12") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "13") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "14") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "15") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "16") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "17") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "18") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "19") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "20") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "21") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "22") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "23") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "24") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "25") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "26") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "27") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "28") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "29") {
        savethefunction_rvar = "丑";
    }
    if (dushu == "30") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "31") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "32") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "33") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "34") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "35") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "36") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "37") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "38") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "39") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "40") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "41") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "42") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "43") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "44") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "45") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "46") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "47") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "48") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "49") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "50") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "51") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "52") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "53") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "54") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "55") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "56") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "57") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "58") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "59") {
        savethefunction_rvar = "寅";
    }
    if (dushu == "60") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "61") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "62") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "63") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "64") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "65") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "66") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "67") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "68") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "69") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "70") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "71") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "72") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "73") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "74") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "75") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "76") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "77") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "78") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "79") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "80") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "81") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "82") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "83") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "84") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "85") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "86") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "87") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "88") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "89") {
        savethefunction_rvar = "卯";
    }
    if (dushu == "90") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "91") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "92") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "93") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "94") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "95") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "96") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "97") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "98") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "99") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "100") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "101") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "102") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "103") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "104") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "105") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "106") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "107") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "108") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "109") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "110") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "111") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "112") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "113") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "114") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "115") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "116") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "117") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "118") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "119") {
        savethefunction_rvar = "辰";
    }
    if (dushu == "120") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "121") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "122") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "123") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "124") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "125") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "126") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "127") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "128") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "129") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "130") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "131") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "132") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "133") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "134") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "135") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "136") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "137") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "138") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "139") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "140") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "141") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "142") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "143") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "144") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "145") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "146") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "147") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "148") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "149") {
        savethefunction_rvar = "巳";
    }
    if (dushu == "150") {
        savethefunction_rvar = "午";
    }
    if (dushu == "151") {
        savethefunction_rvar = "午";
    }
    if (dushu == "152") {
        savethefunction_rvar = "午";
    }
    if (dushu == "153") {
        savethefunction_rvar = "午";
    }
    if (dushu == "154") {
        savethefunction_rvar = "午";
    }
    if (dushu == "155") {
        savethefunction_rvar = "午";
    }
    if (dushu == "156") {
        savethefunction_rvar = "午";
    }
    if (dushu == "157") {
        savethefunction_rvar = "午";
    }
    if (dushu == "158") {
        savethefunction_rvar = "午";
    }
    if (dushu == "159") {
        savethefunction_rvar = "午";
    }
    if (dushu == "160") {
        savethefunction_rvar = "午";
    }
    if (dushu == "161") {
        savethefunction_rvar = "午";
    }
    if (dushu == "162") {
        savethefunction_rvar = "午";
    }
    if (dushu == "163") {
        savethefunction_rvar = "午";
    }
    if (dushu == "164") {
        savethefunction_rvar = "午";
    }
    if (dushu == "165") {
        savethefunction_rvar = "午";
    }
    if (dushu == "166") {
        savethefunction_rvar = "午";
    }
    if (dushu == "167") {
        savethefunction_rvar = "午";
    }
    if (dushu == "168") {
        savethefunction_rvar = "午";
    }
    if (dushu == "169") {
        savethefunction_rvar = "午";
    }
    if (dushu == "170") {
        savethefunction_rvar = "午";
    }
    if (dushu == "171") {
        savethefunction_rvar = "午";
    }
    if (dushu == "172") {
        savethefunction_rvar = "午";
    }
    if (dushu == "173") {
        savethefunction_rvar = "午";
    }
    if (dushu == "174") {
        savethefunction_rvar = "午";
    }
    if (dushu == "175") {
        savethefunction_rvar = "午";
    }
    if (dushu == "176") {
        savethefunction_rvar = "午";
    }
    if (dushu == "177") {
        savethefunction_rvar = "午";
    }
    if (dushu == "178") {
        savethefunction_rvar = "午";
    }
    if (dushu == "179") {
        savethefunction_rvar = "午";
    }
    if (dushu == "180") {
        savethefunction_rvar = "未";
    }
    if (dushu == "181") {
        savethefunction_rvar = "未";
    }
    if (dushu == "182") {
        savethefunction_rvar = "未";
    }
    if (dushu == "183") {
        savethefunction_rvar = "未";
    }
    if (dushu == "184") {
        savethefunction_rvar = "未";
    }
    if (dushu == "185") {
        savethefunction_rvar = "未";
    }
    if (dushu == "186") {
        savethefunction_rvar = "未";
    }
    if (dushu == "187") {
        savethefunction_rvar = "未";
    }
    if (dushu == "188") {
        savethefunction_rvar = "未";
    }
    if (dushu == "189") {
        savethefunction_rvar = "未";
    }
    if (dushu == "190") {
        savethefunction_rvar = "未";
    }
    if (dushu == "191") {
        savethefunction_rvar = "未";
    }
    if (dushu == "192") {
        savethefunction_rvar = "未";
    }
    if (dushu == "193") {
        savethefunction_rvar = "未";
    }
    if (dushu == "194") {
        savethefunction_rvar = "未";
    }
    if (dushu == "195") {
        savethefunction_rvar = "未";
    }
    if (dushu == "196") {
        savethefunction_rvar = "未";
    }
    if (dushu == "197") {
        savethefunction_rvar = "未";
    }
    if (dushu == "198") {
        savethefunction_rvar = "未";
    }
    if (dushu == "199") {
        savethefunction_rvar = "未";
    }
    if (dushu == "200") {
        savethefunction_rvar = "未";
    }
    if (dushu == "201") {
        savethefunction_rvar = "未";
    }
    if (dushu == "202") {
        savethefunction_rvar = "未";
    }
    if (dushu == "203") {
        savethefunction_rvar = "未";
    }
    if (dushu == "204") {
        savethefunction_rvar = "未";
    }
    if (dushu == "205") {
        savethefunction_rvar = "未";
    }
    if (dushu == "206") {
        savethefunction_rvar = "未";
    }
    if (dushu == "207") {
        savethefunction_rvar = "未";
    }
    if (dushu == "208") {
        savethefunction_rvar = "未";
    }
    if (dushu == "209") {
        savethefunction_rvar = "未";
    }
    if (dushu == "210") {
        savethefunction_rvar = "申";
    }
    if (dushu == "211") {
        savethefunction_rvar = "申";
    }
    if (dushu == "212") {
        savethefunction_rvar = "申";
    }
    if (dushu == "213") {
        savethefunction_rvar = "申";
    }
    if (dushu == "214") {
        savethefunction_rvar = "申";
    }
    if (dushu == "215") {
        savethefunction_rvar = "申";
    }
    if (dushu == "216") {
        savethefunction_rvar = "申";
    }
    if (dushu == "217") {
        savethefunction_rvar = "申";
    }
    if (dushu == "218") {
        savethefunction_rvar = "申";
    }
    if (dushu == "219") {
        savethefunction_rvar = "申";
    }
    if (dushu == "220") {
        savethefunction_rvar = "申";
    }
    if (dushu == "221") {
        savethefunction_rvar = "申";
    }
    if (dushu == "222") {
        savethefunction_rvar = "申";
    }
    if (dushu == "223") {
        savethefunction_rvar = "申";
    }
    if (dushu == "224") {
        savethefunction_rvar = "申";
    }
    if (dushu == "225") {
        savethefunction_rvar = "申";
    }
    if (dushu == "226") {
        savethefunction_rvar = "申";
    }
    if (dushu == "227") {
        savethefunction_rvar = "申";
    }
    if (dushu == "228") {
        savethefunction_rvar = "申";
    }
    if (dushu == "229") {
        savethefunction_rvar = "申";
    }
    if (dushu == "230") {
        savethefunction_rvar = "申";
    }
    if (dushu == "231") {
        savethefunction_rvar = "申";
    }
    if (dushu == "232") {
        savethefunction_rvar = "申";
    }
    if (dushu == "233") {
        savethefunction_rvar = "申";
    }
    if (dushu == "234") {
        savethefunction_rvar = "申";
    }
    if (dushu == "235") {
        savethefunction_rvar = "申";
    }
    if (dushu == "236") {
        savethefunction_rvar = "申";
    }
    if (dushu == "237") {
        savethefunction_rvar = "申";
    }
    if (dushu == "238") {
        savethefunction_rvar = "申";
    }
    if (dushu == "239") {
        savethefunction_rvar = "申";
    }
    if (dushu == "240") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "241") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "242") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "243") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "244") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "245") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "246") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "247") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "248") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "249") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "250") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "251") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "252") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "253") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "254") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "255") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "256") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "257") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "258") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "259") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "260") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "261") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "262") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "263") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "264") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "265") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "266") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "267") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "268") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "269") {
        savethefunction_rvar = "酉";
    }
    if (dushu == "270") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "271") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "272") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "273") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "274") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "275") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "276") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "277") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "278") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "279") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "280") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "281") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "282") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "283") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "284") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "285") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "286") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "287") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "288") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "289") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "290") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "291") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "292") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "293") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "294") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "295") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "296") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "297") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "298") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "299") {
        savethefunction_rvar = "戌";
    }
    if (dushu == "300") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "301") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "302") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "303") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "304") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "305") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "306") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "307") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "308") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "309") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "310") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "311") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "312") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "313") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "314") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "315") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "316") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "317") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "318") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "319") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "320") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "321") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "322") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "323") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "324") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "325") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "326") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "327") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "328") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "329") {
        savethefunction_rvar = "亥";
    }
    if (dushu == "330") {
        savethefunction_rvar = "子";
    }
    if (dushu == "331") {
        savethefunction_rvar = "子";
    }
    if (dushu == "332") {
        savethefunction_rvar = "子";
    }
    if (dushu == "333") {
        savethefunction_rvar = "子";
    }
    if (dushu == "334") {
        savethefunction_rvar = "子";
    }
    if (dushu == "335") {
        savethefunction_rvar = "子";
    }
    if (dushu == "336") {
        savethefunction_rvar = "子";
    }
    if (dushu == "337") {
        savethefunction_rvar = "子";
    }
    if (dushu == "338") {
        savethefunction_rvar = "子";
    }
    if (dushu == "339") {
        savethefunction_rvar = "子";
    }
    if (dushu == "340") {
        savethefunction_rvar = "子";
    }
    if (dushu == "341") {
        savethefunction_rvar = "子";
    }
    if (dushu == "342") {
        savethefunction_rvar = "子";
    }
    if (dushu == "343") {
        savethefunction_rvar = "子";
    }
    if (dushu == "344") {
        savethefunction_rvar = "子";
    }
    if (dushu == "345") {
        savethefunction_rvar = "子";
    }
    if (dushu == "346") {
        savethefunction_rvar = "子";
    }
    if (dushu == "347") {
        savethefunction_rvar = "子";
    }
    if (dushu == "348") {
        savethefunction_rvar = "子";
    }
    if (dushu == "349") {
        savethefunction_rvar = "子";
    }
    if (dushu == "350") {
        savethefunction_rvar = "子";
    }
    if (dushu == "351") {
        savethefunction_rvar = "子";
    }
    if (dushu == "352") {
        savethefunction_rvar = "子";
    }
    if (dushu == "353") {
        savethefunction_rvar = "子";
    }
    if (dushu == "354") {
        savethefunction_rvar = "子";
    }
    if (dushu == "355") {
        savethefunction_rvar = "子";
    }
    if (dushu == "356") {
        savethefunction_rvar = "子";
    }
    if (dushu == "357") {
        savethefunction_rvar = "子";
    }
    if (dushu == "358") {
        savethefunction_rvar = "子";
    }
    if (dushu == "359") {
        savethefunction_rvar = "子";
    }
    return savethefunction_rvar;
}

function zfsr(dz) {
    switch (dz) {
    case "子":
        savethefunction_rvar = 1;
        break;
    case "丑":
        savethefunction_rvar = 2;
        break;
    case "寅":
        savethefunction_rvar = 3;
        break;
    case "卯":
        savethefunction_rvar = 4;
        break;
    case "辰":
        savethefunction_rvar = 5;
        break;
    case "巳":
        savethefunction_rvar = 6;
        break;
    case "午":
        savethefunction_rvar = 7;
        break;
    case "未":
        savethefunction_rvar = 8;
        break;
    case "申":
        savethefunction_rvar = 9;
        break;
    case "酉":
        savethefunction_rvar = 10;
        break;
    case "戌":
        savethefunction_rvar = 11;
        break;
    case "亥":
        savethefunction_rvar = 12;
    }
    return savethefunction_rvar;
}
function jieguoshu(dushu) {
    var d1;
    d1 = Math.floor(dushu) + 180;
    if (d1 <= 359) {
        dushu = CStr(d1);
    } else {
        dushu = CStr(d1 - 360);
    }

    if (dushu == "0") {
        savethefunction_rvar = "3";
    }
    if (dushu == "1") {
        savethefunction_rvar = "3";
    }
    if (dushu == "2") {
        savethefunction_rvar = "3";
    }
    if (dushu == "3") {
        savethefunction_rvar = "3";
    }
    if (dushu == "4") {
        savethefunction_rvar = "3";
    }
    if (dushu == "5") {
        savethefunction_rvar = "9";
    }
    if (dushu == "6") {
        savethefunction_rvar = "9";
    }
    if (dushu == "7") {
        savethefunction_rvar = "9";
    }
    if (dushu == "8") {
        savethefunction_rvar = "9";
    }
    if (dushu == "9") {
        savethefunction_rvar = "9";
    }
    if (dushu == "10") {
        savethefunction_rvar = "6";
    }
    if (dushu == "11") {
        savethefunction_rvar = "6";
    }
    if (dushu == "12") {
        savethefunction_rvar = "6";
    }
    if (dushu == "13") {
        savethefunction_rvar = "6";
    }
    if (dushu == "14") {
        savethefunction_rvar = "6";
    }
    if (dushu == "15") {
        savethefunction_rvar = "8";
    }
    if (dushu == "16") {
        savethefunction_rvar = "8";
    }
    if (dushu == "17") {
        savethefunction_rvar = "8";
    }
    if (dushu == "18") {
        savethefunction_rvar = "8";
    }
    if (dushu == "19") {
        savethefunction_rvar = "8";
    }
    if (dushu == "20") {
        savethefunction_rvar = "5";
    }
    if (dushu == "21") {
        savethefunction_rvar = "5";
    }
    if (dushu == "22") {
        savethefunction_rvar = "5";
    }
    if (dushu == "23") {
        savethefunction_rvar = "5";
    }
    if (dushu == "24") {
        savethefunction_rvar = "5";
    }
    if (dushu == "25") {
        savethefunction_rvar = "2";
    }
    if (dushu == "26") {
        savethefunction_rvar = "2";
    }
    if (dushu == "27") {
        savethefunction_rvar = "2";
    }
    if (dushu == "28") {
        savethefunction_rvar = "2";
    }
    if (dushu == "29") {
        savethefunction_rvar = "2";
    }
    if (dushu == "30") {
        savethefunction_rvar = "9";
    }
    if (dushu == "31") {
        savethefunction_rvar = "9";
    }
    if (dushu == "32") {
        savethefunction_rvar = "9";
    }
    if (dushu == "33") {
        savethefunction_rvar = "9";
    }
    if (dushu == "34") {
        savethefunction_rvar = "9";
    }
    if (dushu == "35") {
        savethefunction_rvar = "6";
    }
    if (dushu == "36") {
        savethefunction_rvar = "6";
    }
    if (dushu == "37") {
        savethefunction_rvar = "6";
    }
    if (dushu == "38") {
        savethefunction_rvar = "6";
    }
    if (dushu == "39") {
        savethefunction_rvar = "6";
    }
    if (dushu == "40") {
        savethefunction_rvar = "3";
    }
    if (dushu == "41") {
        savethefunction_rvar = "3";
    }
    if (dushu == "42") {
        savethefunction_rvar = "3";
    }
    if (dushu == "43") {
        savethefunction_rvar = "3";
    }
    if (dushu == "44") {
        savethefunction_rvar = "3";
    }
    if (dushu == "45") {
        savethefunction_rvar = "1";
    }
    if (dushu == "46") {
        savethefunction_rvar = "1";
    }
    if (dushu == "47") {
        savethefunction_rvar = "1";
    }
    if (dushu == "48") {
        savethefunction_rvar = "1";
    }
    if (dushu == "49") {
        savethefunction_rvar = "1";
    }
    if (dushu == "50") {
        savethefunction_rvar = "7";
    }
    if (dushu == "51") {
        savethefunction_rvar = "7";
    }
    if (dushu == "52") {
        savethefunction_rvar = "7";
    }
    if (dushu == "53") {
        savethefunction_rvar = "7";
    }
    if (dushu == "54") {
        savethefunction_rvar = "7";
    }
    if (dushu == "55") {
        savethefunction_rvar = "4";
    }
    if (dushu == "56") {
        savethefunction_rvar = "4";
    }
    if (dushu == "57") {
        savethefunction_rvar = "4";
    }
    if (dushu == "58") {
        savethefunction_rvar = "4";
    }
    if (dushu == "59") {
        savethefunction_rvar = "4";
    }
    if (dushu == "60") {
        savethefunction_rvar = "3";
    }
    if (dushu == "61") {
        savethefunction_rvar = "3";
    }
    if (dushu == "62") {
        savethefunction_rvar = "3";
    }
    if (dushu == "63") {
        savethefunction_rvar = "3";
    }
    if (dushu == "64") {
        savethefunction_rvar = "3";
    }
    if (dushu == "65") {
        savethefunction_rvar = "9";
    }
    if (dushu == "66") {
        savethefunction_rvar = "9";
    }
    if (dushu == "67") {
        savethefunction_rvar = "9";
    }
    if (dushu == "68") {
        savethefunction_rvar = "9";
    }
    if (dushu == "69") {
        savethefunction_rvar = "9";
    }
    if (dushu == "70") {
        savethefunction_rvar = "6";
    }
    if (dushu == "71") {
        savethefunction_rvar = "6";
    }
    if (dushu == "72") {
        savethefunction_rvar = "6";
    }
    if (dushu == "73") {
        savethefunction_rvar = "6";
    }
    if (dushu == "74") {
        savethefunction_rvar = "6";
    }
    if (dushu == "75") {
        savethefunction_rvar = "4";
    }
    if (dushu == "76") {
        savethefunction_rvar = "4";
    }
    if (dushu == "77") {
        savethefunction_rvar = "4";
    }
    if (dushu == "78") {
        savethefunction_rvar = "4";
    }
    if (dushu == "79") {
        savethefunction_rvar = "4";
    }
    if (dushu == "80") {
        savethefunction_rvar = "1";
    }
    if (dushu == "81") {
        savethefunction_rvar = "1";
    }
    if (dushu == "82") {
        savethefunction_rvar = "1";
    }
    if (dushu == "83") {
        savethefunction_rvar = "1";
    }
    if (dushu == "84") {
        savethefunction_rvar = "1";
    }
    if (dushu == "85") {
        savethefunction_rvar = "7";
    }
    if (dushu == "86") {
        savethefunction_rvar = "7";
    }
    if (dushu == "87") {
        savethefunction_rvar = "7";
    }
    if (dushu == "88") {
        savethefunction_rvar = "7";
    }
    if (dushu == "89") {
        savethefunction_rvar = "7";
    }
    if (dushu == "90") {
        savethefunction_rvar = "5";
    }
    if (dushu == "91") {
        savethefunction_rvar = "5";
    }
    if (dushu == "92") {
        savethefunction_rvar = "5";
    }
    if (dushu == "93") {
        savethefunction_rvar = "5";
    }
    if (dushu == "94") {
        savethefunction_rvar = "5";
    }
    if (dushu == "95") {
        savethefunction_rvar = "2";
    }
    if (dushu == "96") {
        savethefunction_rvar = "2";
    }
    if (dushu == "97") {
        savethefunction_rvar = "2";
    }
    if (dushu == "98") {
        savethefunction_rvar = "2";
    }
    if (dushu == "99") {
        savethefunction_rvar = "2";
    }
    if (dushu == "100") {
        savethefunction_rvar = "8";
    }
    if (dushu == "101") {
        savethefunction_rvar = "8";
    }
    if (dushu == "102") {
        savethefunction_rvar = "8";
    }
    if (dushu == "103") {
        savethefunction_rvar = "8";
    }
    if (dushu == "104") {
        savethefunction_rvar = "8";
    }
    if (dushu == "105") {
        savethefunction_rvar = "4";
    }
    if (dushu == "106") {
        savethefunction_rvar = "4";
    }
    if (dushu == "107") {
        savethefunction_rvar = "4";
    }
    if (dushu == "108") {
        savethefunction_rvar = "4";
    }
    if (dushu == "109") {
        savethefunction_rvar = "4";
    }
    if (dushu == "110") {
        savethefunction_rvar = "1";
    }
    if (dushu == "111") {
        savethefunction_rvar = "1";
    }
    if (dushu == "112") {
        savethefunction_rvar = "1";
    }
    if (dushu == "113") {
        savethefunction_rvar = "1";
    }
    if (dushu == "114") {
        savethefunction_rvar = "1";
    }
    if (dushu == "115") {
        savethefunction_rvar = "7";
    }
    if (dushu == "116") {
        savethefunction_rvar = "7";
    }
    if (dushu == "117") {
        savethefunction_rvar = "7";
    }
    if (dushu == "118") {
        savethefunction_rvar = "7";
    }
    if (dushu == "119") {
        savethefunction_rvar = "7";
    }
    if (dushu == "120") {
        savethefunction_rvar = "5";
    }
    if (dushu == "121") {
        savethefunction_rvar = "5";
    }
    if (dushu == "122") {
        savethefunction_rvar = "5";
    }
    if (dushu == "123") {
        savethefunction_rvar = "5";
    }
    if (dushu == "124") {
        savethefunction_rvar = "5";
    }
    if (dushu == "125") {
        savethefunction_rvar = "2";
    }
    if (dushu == "126") {
        savethefunction_rvar = "2";
    }
    if (dushu == "127") {
        savethefunction_rvar = "2";
    }
    if (dushu == "128") {
        savethefunction_rvar = "2";
    }
    if (dushu == "129") {
        savethefunction_rvar = "2";
    }
    if (dushu == "130") {
        savethefunction_rvar = "8";
    }
    if (dushu == "131") {
        savethefunction_rvar = "8";
    }
    if (dushu == "132") {
        savethefunction_rvar = "8";
    }
    if (dushu == "133") {
        savethefunction_rvar = "8";
    }
    if (dushu == "134") {
        savethefunction_rvar = "8";
    }
    if (dushu == "135") {
        savethefunction_rvar = "6";
    }
    if (dushu == "136") {
        savethefunction_rvar = "6";
    }
    if (dushu == "137") {
        savethefunction_rvar = "6";
    }
    if (dushu == "138") {
        savethefunction_rvar = "6";
    }
    if (dushu == "139") {
        savethefunction_rvar = "6";
    }
    if (dushu == "140") {
        savethefunction_rvar = "9";
    }
    if (dushu == "141") {
        savethefunction_rvar = "9";
    }
    if (dushu == "142") {
        savethefunction_rvar = "9";
    }
    if (dushu == "143") {
        savethefunction_rvar = "9";
    }
    if (dushu == "144") {
        savethefunction_rvar = "9";
    }
    if (dushu == "145") {
        savethefunction_rvar = "3";
    }
    if (dushu == "146") {
        savethefunction_rvar = "3";
    }
    if (dushu == "147") {
        savethefunction_rvar = "3";
    }
    if (dushu == "148") {
        savethefunction_rvar = "3";
    }
    if (dushu == "149") {
        savethefunction_rvar = "3";
    }
    if (dushu == "150") {
        savethefunction_rvar = "9";
    }
    if (dushu == "151") {
        savethefunction_rvar = "9";
    }
    if (dushu == "152") {
        savethefunction_rvar = "9";
    }
    if (dushu == "153") {
        savethefunction_rvar = "9";
    }
    if (dushu == "154") {
        savethefunction_rvar = "9";
    }
    if (dushu == "155") {
        savethefunction_rvar = "3";
    }
    if (dushu == "156") {
        savethefunction_rvar = "3";
    }
    if (dushu == "157") {
        savethefunction_rvar = "3";
    }
    if (dushu == "158") {
        savethefunction_rvar = "3";
    }
    if (dushu == "159") {
        savethefunction_rvar = "3";
    }
    if (dushu == "160") {
        savethefunction_rvar = "6";
    }
    if (dushu == "161") {
        savethefunction_rvar = "6";
    }
    if (dushu == "162") {
        savethefunction_rvar = "6";
    }
    if (dushu == "163") {
        savethefunction_rvar = "6";
    }
    if (dushu == "164") {
        savethefunction_rvar = "6";
    }
    if (dushu == "165") {
        savethefunction_rvar = "8";
    }
    if (dushu == "166") {
        savethefunction_rvar = "8";
    }
    if (dushu == "167") {
        savethefunction_rvar = "8";
    }
    if (dushu == "168") {
        savethefunction_rvar = "8";
    }
    if (dushu == "169") {
        savethefunction_rvar = "8";
    }
    if (dushu == "170") {
        savethefunction_rvar = "2";
    }
    if (dushu == "171") {
        savethefunction_rvar = "2";
    }
    if (dushu == "172") {
        savethefunction_rvar = "2";
    }
    if (dushu == "173") {
        savethefunction_rvar = "2";
    }
    if (dushu == "174") {
        savethefunction_rvar = "2";
    }
    if (dushu == "175") {
        savethefunction_rvar = "5";
    }
    if (dushu == "176") {
        savethefunction_rvar = "5";
    }
    if (dushu == "177") {
        savethefunction_rvar = "5";
    }
    if (dushu == "178") {
        savethefunction_rvar = "5";
    }
    if (dushu == "179") {
        savethefunction_rvar = "5";
    }
    if (dushu == "180") {
        savethefunction_rvar = "7";
    }
    if (dushu == "181") {
        savethefunction_rvar = "7";
    }
    if (dushu == "182") {
        savethefunction_rvar = "7";
    }
    if (dushu == "183") {
        savethefunction_rvar = "7";
    }
    if (dushu == "184") {
        savethefunction_rvar = "7";
    }
    if (dushu == "185") {
        savethefunction_rvar = "1";
    }
    if (dushu == "186") {
        savethefunction_rvar = "1";
    }
    if (dushu == "187") {
        savethefunction_rvar = "1";
    }
    if (dushu == "188") {
        savethefunction_rvar = "1";
    }
    if (dushu == "189") {
        savethefunction_rvar = "1";
    }
    if (dushu == "190") {
        savethefunction_rvar = "4";
    }
    if (dushu == "191") {
        savethefunction_rvar = "4";
    }
    if (dushu == "192") {
        savethefunction_rvar = "4";
    }
    if (dushu == "193") {
        savethefunction_rvar = "4";
    }
    if (dushu == "194") {
        savethefunction_rvar = "4";
    }
    if (dushu == "195") {
        savethefunction_rvar = "2";
    }
    if (dushu == "196") {
        savethefunction_rvar = "2";
    }
    if (dushu == "197") {
        savethefunction_rvar = "2";
    }
    if (dushu == "198") {
        savethefunction_rvar = "2";
    }
    if (dushu == "199") {
        savethefunction_rvar = "2";
    }
    if (dushu == "200") {
        savethefunction_rvar = "5";
    }
    if (dushu == "201") {
        savethefunction_rvar = "5";
    }
    if (dushu == "202") {
        savethefunction_rvar = "5";
    }
    if (dushu == "203") {
        savethefunction_rvar = "5";
    }
    if (dushu == "204") {
        savethefunction_rvar = "5";
    }
    if (dushu == "205") {
        savethefunction_rvar = "8";
    }
    if (dushu == "206") {
        savethefunction_rvar = "8";
    }
    if (dushu == "207") {
        savethefunction_rvar = "8";
    }
    if (dushu == "208") {
        savethefunction_rvar = "8";
    }
    if (dushu == "209") {
        savethefunction_rvar = "8";
    }
    if (dushu == "210") {
        savethefunction_rvar = "1";
    }
    if (dushu == "211") {
        savethefunction_rvar = "1";
    }
    if (dushu == "212") {
        savethefunction_rvar = "1";
    }
    if (dushu == "213") {
        savethefunction_rvar = "1";
    }
    if (dushu == "214") {
        savethefunction_rvar = "1";
    }
    if (dushu == "215") {
        savethefunction_rvar = "4";
    }
    if (dushu == "216") {
        savethefunction_rvar = "4";
    }
    if (dushu == "217") {
        savethefunction_rvar = "4";
    }
    if (dushu == "218") {
        savethefunction_rvar = "4";
    }
    if (dushu == "219") {
        savethefunction_rvar = "4";
    }
    if (dushu == "220") {
        savethefunction_rvar = "7";
    }
    if (dushu == "221") {
        savethefunction_rvar = "7";
    }
    if (dushu == "222") {
        savethefunction_rvar = "7";
    }
    if (dushu == "223") {
        savethefunction_rvar = "7";
    }
    if (dushu == "224") {
        savethefunction_rvar = "7";
    }
    if (dushu == "225") {
        savethefunction_rvar = "9";
    }
    if (dushu == "226") {
        savethefunction_rvar = "9";
    }
    if (dushu == "227") {
        savethefunction_rvar = "9";
    }
    if (dushu == "228") {
        savethefunction_rvar = "9";
    }
    if (dushu == "229") {
        savethefunction_rvar = "9";
    }
    if (dushu == "230") {
        savethefunction_rvar = "3";
    }
    if (dushu == "231") {
        savethefunction_rvar = "3";
    }
    if (dushu == "232") {
        savethefunction_rvar = "3";
    }
    if (dushu == "233") {
        savethefunction_rvar = "3";
    }
    if (dushu == "234") {
        savethefunction_rvar = "3";
    }
    if (dushu == "235") {
        savethefunction_rvar = "6";
    }
    if (dushu == "236") {
        savethefunction_rvar = "6";
    }
    if (dushu == "237") {
        savethefunction_rvar = "6";
    }
    if (dushu == "238") {
        savethefunction_rvar = "6";
    }
    if (dushu == "239") {
        savethefunction_rvar = "6";
    }
    if (dushu == "240") {
        savethefunction_rvar = "7";
    }
    if (dushu == "241") {
        savethefunction_rvar = "7";
    }
    if (dushu == "242") {
        savethefunction_rvar = "7";
    }
    if (dushu == "243") {
        savethefunction_rvar = "7";
    }
    if (dushu == "244") {
        savethefunction_rvar = "7";
    }
    if (dushu == "245") {
        savethefunction_rvar = "1";
    }
    if (dushu == "246") {
        savethefunction_rvar = "1";
    }
    if (dushu == "247") {
        savethefunction_rvar = "1";
    }
    if (dushu == "248") {
        savethefunction_rvar = "1";
    }
    if (dushu == "249") {
        savethefunction_rvar = "1";
    }
    if (dushu == "250") {
        savethefunction_rvar = "4";
    }
    if (dushu == "251") {
        savethefunction_rvar = "4";
    }
    if (dushu == "252") {
        savethefunction_rvar = "4";
    }
    if (dushu == "253") {
        savethefunction_rvar = "4";
    }
    if (dushu == "254") {
        savethefunction_rvar = "4";
    }
    if (dushu == "255") {
        savethefunction_rvar = "6";
    }
    if (dushu == "256") {
        savethefunction_rvar = "6";
    }
    if (dushu == "257") {
        savethefunction_rvar = "6";
    }
    if (dushu == "258") {
        savethefunction_rvar = "6";
    }
    if (dushu == "259") {
        savethefunction_rvar = "6";
    }
    if (dushu == "260") {
        savethefunction_rvar = "9";
    }
    if (dushu == "261") {
        savethefunction_rvar = "9";
    }
    if (dushu == "262") {
        savethefunction_rvar = "9";
    }
    if (dushu == "263") {
        savethefunction_rvar = "9";
    }
    if (dushu == "264") {
        savethefunction_rvar = "9";
    }
    if (dushu == "265") {
        savethefunction_rvar = "3";
    }
    if (dushu == "266") {
        savethefunction_rvar = "3";
    }
    if (dushu == "267") {
        savethefunction_rvar = "3";
    }
    if (dushu == "268") {
        savethefunction_rvar = "3";
    }
    if (dushu == "269") {
        savethefunction_rvar = "3";
    }
    if (dushu == "270") {
        savethefunction_rvar = "5";
    }
    if (dushu == "271") {
        savethefunction_rvar = "5";
    }
    if (dushu == "272") {
        savethefunction_rvar = "5";
    }
    if (dushu == "273") {
        savethefunction_rvar = "5";
    }
    if (dushu == "274") {
        savethefunction_rvar = "5";
    }
    if (dushu == "275") {
        savethefunction_rvar = "8";
    }
    if (dushu == "276") {
        savethefunction_rvar = "8";
    }
    if (dushu == "277") {
        savethefunction_rvar = "8";
    }
    if (dushu == "278") {
        savethefunction_rvar = "8";
    }
    if (dushu == "279") {
        savethefunction_rvar = "8";
    }
    if (dushu == "280") {
        savethefunction_rvar = "2";
    }
    if (dushu == "281") {
        savethefunction_rvar = "2";
    }
    if (dushu == "282") {
        savethefunction_rvar = "2";
    }
    if (dushu == "283") {
        savethefunction_rvar = "2";
    }
    if (dushu == "284") {
        savethefunction_rvar = "2";
    }
    if (dushu == "285") {
        savethefunction_rvar = "6";
    }
    if (dushu == "286") {
        savethefunction_rvar = "6";
    }
    if (dushu == "287") {
        savethefunction_rvar = "6";
    }
    if (dushu == "288") {
        savethefunction_rvar = "6";
    }
    if (dushu == "289") {
        savethefunction_rvar = "6";
    }
    if (dushu == "290") {
        savethefunction_rvar = "9";
    }
    if (dushu == "291") {
        savethefunction_rvar = "9";
    }
    if (dushu == "292") {
        savethefunction_rvar = "9";
    }
    if (dushu == "293") {
        savethefunction_rvar = "9";
    }
    if (dushu == "294") {
        savethefunction_rvar = "9";
    }
    if (dushu == "295") {
        savethefunction_rvar = "3";
    }
    if (dushu == "296") {
        savethefunction_rvar = "3";
    }
    if (dushu == "297") {
        savethefunction_rvar = "3";
    }
    if (dushu == "298") {
        savethefunction_rvar = "3";
    }
    if (dushu == "299") {
        savethefunction_rvar = "3";
    }
    if (dushu == "300") {
        savethefunction_rvar = "5";
    }
    if (dushu == "301") {
        savethefunction_rvar = "5";
    }
    if (dushu == "302") {
        savethefunction_rvar = "5";
    }
    if (dushu == "303") {
        savethefunction_rvar = "5";
    }
    if (dushu == "304") {
        savethefunction_rvar = "5";
    }
    if (dushu == "305") {
        savethefunction_rvar = "8";
    }
    if (dushu == "306") {
        savethefunction_rvar = "8";
    }
    if (dushu == "307") {
        savethefunction_rvar = "8";
    }
    if (dushu == "308") {
        savethefunction_rvar = "8";
    }
    if (dushu == "309") {
        savethefunction_rvar = "8";
    }
    if (dushu == "310") {
        savethefunction_rvar = "2";
    }
    if (dushu == "311") {
        savethefunction_rvar = "2";
    }
    if (dushu == "312") {
        savethefunction_rvar = "2";
    }
    if (dushu == "313") {
        savethefunction_rvar = "2";
    }
    if (dushu == "314") {
        savethefunction_rvar = "2";
    }
    if (dushu == "315") {
        savethefunction_rvar = "4";
    }
    if (dushu == "316") {
        savethefunction_rvar = "4";
    }
    if (dushu == "317") {
        savethefunction_rvar = "4";
    }
    if (dushu == "318") {
        savethefunction_rvar = "4";
    }
    if (dushu == "319") {
        savethefunction_rvar = "4";
    }
    if (dushu == "320") {
        savethefunction_rvar = "7";
    }
    if (dushu == "321") {
        savethefunction_rvar = "7";
    }
    if (dushu == "322") {
        savethefunction_rvar = "7";
    }
    if (dushu == "323") {
        savethefunction_rvar = "7";
    }
    if (dushu == "324") {
        savethefunction_rvar = "7";
    }
    if (dushu == "325") {
        savethefunction_rvar = "1";
    }
    if (dushu == "326") {
        savethefunction_rvar = "1";
    }
    if (dushu == "327") {
        savethefunction_rvar = "1";
    }
    if (dushu == "328") {
        savethefunction_rvar = "1";
    }
    if (dushu == "329") {
        savethefunction_rvar = "1";
    }
    if (dushu == "330") {
        savethefunction_rvar = "1";
    }
    if (dushu == "331") {
        savethefunction_rvar = "1";
    }
    if (dushu == "332") {
        savethefunction_rvar = "1";
    }
    if (dushu == "333") {
        savethefunction_rvar = "1";
    }
    if (dushu == "334") {
        savethefunction_rvar = "1";
    }
    if (dushu == "335") {
        savethefunction_rvar = "7";
    }
    if (dushu == "336") {
        savethefunction_rvar = "7";
    }
    if (dushu == "337") {
        savethefunction_rvar = "7";
    }
    if (dushu == "338") {
        savethefunction_rvar = "7";
    }
    if (dushu == "339") {
        savethefunction_rvar = "7";
    }
    if (dushu == "340") {
        savethefunction_rvar = "4";
    }
    if (dushu == "341") {
        savethefunction_rvar = "4";
    }
    if (dushu == "342") {
        savethefunction_rvar = "4";
    }
    if (dushu == "343") {
        savethefunction_rvar = "4";
    }
    if (dushu == "344") {
        savethefunction_rvar = "4";
    }
    if (dushu == "345") {
        savethefunction_rvar = "2";
    }
    if (dushu == "346") {
        savethefunction_rvar = "2";
    }
    if (dushu == "347") {
        savethefunction_rvar = "2";
    }
    if (dushu == "348") {
        savethefunction_rvar = "2";
    }
    if (dushu == "349") {
        savethefunction_rvar = "2";
    }
    if (dushu == "350") {
        savethefunction_rvar = "8";
    }
    if (dushu == "351") {
        savethefunction_rvar = "8";
    }
    if (dushu == "352") {
        savethefunction_rvar = "8";
    }
    if (dushu == "353") {
        savethefunction_rvar = "8";
    }
    if (dushu == "354") {
        savethefunction_rvar = "8";
    }
    if (dushu == "355") {
        savethefunction_rvar = "5";
    }
    if (dushu == "356") {
        savethefunction_rvar = "5";
    }
    if (dushu == "357") {
        savethefunction_rvar = "5";
    }
    if (dushu == "358") {
        savethefunction_rvar = "5";
    }
    if (dushu == "359") {
        savethefunction_rvar = "5";
    }
    return savethefunction_rvar;
}

window.addEventListener('load',function() {
    Form6.style.display = 'block';
    NSB.addProperties(TitleBar6);
    if (true) {
        im1_ref = new iScroll('im1_scroller', {
            bounce: true,
            zoom: false
        });
        im1.height = (300 == 0) ? 10 : 300;
    };
    NSB.addProperties(im1, im1_scroller);
    NSB.addProperties(Button10);
    Form6.style.display = 'none';
},false);
NSB.addProperties(Form6);
TitleBar6.onclick = function(choice) {
    if (choice == "返回") {
        Form6.style.webkitTransitionDuration = "1000ms";
        Form6.style.webkitTransform = "translateX(-" + SysInfo(0) + "px)";
        setTimeout(form1show, 500);
    }
    if (choice == "保存修改") {
        localStorage.a = Textarea3.value;
        Textarea3.value = localStorage.a;
        alertWin("白云奇门", "<div style='padding-top:70px;font-size:14px;'>修改成功！</div>", 300, 200);
        setTimeout(form6show, 100);
    }
    return savethefunction_rvar;
}

function sv() {
    if (localStorage.a == undefined) {
        localStorage.a = "";
        Textarea3.value = "";
    } else {
        Textarea3.value = localStorage.a;
    }
}

im1.onclick = function(choice) {
    if (TypeName(choice) != "object") {
        //MsgBox "选择: " & choice
        NSB.MsgBox("选择No: " + choice, 0, " ");
        showv(choice);
        setTimeout(form4show, 100);
    }
    return savethefunction_rvar;
}

Button10.onclick = function() {
    //NSB.MsgBox "谨慎操作将清空所有数据", 3
    NSB.MsgBox(Button10done, "谨慎！此操作将清空所有数据!", 4 + 32, TITLE);
    //drop()
    //im1.deleteItem("all")
    //myrefresh()
    return savethefunction_rvar;
}

function Button10done(result) {
    if (result == 6) {
        drop();
        im1.deleteItem("all");
    } else {
        setTimeout(form6show, 100);
    }
}
//计算月将节气函数－－－－－－－－－－－－－－－－－－－－－－
function sjsx(snian, nlyj, d, t) {
    savethefunction_rvar = "";
    var gihe;
    var jieqi = createMultiDimArray('26');
    var gh = createMultiDimArray('25');
    gh[0] = datevalue("1/1/" + snian + " " + "00:00"); //"大雪
    gh[1] = datevalue(Mid(d, 6, 5) + "/" + snian + " " + Mid(t, 6, 5)); //1/6""小寒"
    gh[2] = datevalue(Mid(d, 11, 5) + "/" + snian + " " + Mid(t, 11, 5)); //1/20"大寒"
    gh[3] = datevalue(Mid(d, 16, 5) + "/" + snian + " " + Mid(t, 16, 5)); //2/4"立春"
    gh[4] = datevalue(Mid(d, 21, 5) + "/" + snian + " " + Mid(t, 21, 5)); //2/19"雨水"
    gh[5] = datevalue(Mid(d, 26, 5) + "/" + snian + " " + Mid(t, 26, 5)); //3/6"惊蛰"
    gh[6] = datevalue(Mid(d, 31, 5) + "/" + snian + " " + Mid(t, 31, 5)); //3/21"春分"
    gh[7] = datevalue(Mid(d, 36, 5) + "/" + snian + " " + Mid(t, 36, 5)); //4/5"清明"
    gh[8] = datevalue(Mid(d, 41, 5) + "/" + snian + " " + Mid(t, 41, 5)); //4/20"谷雨"
    gh[9] = datevalue(Mid(d, 46, 5) + "/" + snian + " " + Mid(t, 46, 5)); //5/6"立夏"
    gh[10] = datevalue(Mid(d, 51, 5) + "/" + snian + " " + Mid(t, 51, 5)); //5/21"小满"
    gh[11] = datevalue(Mid(d, 56, 5) + "/" + snian + " " + Mid(t, 56, 5)); //6/6"芒种"
    gh[12] = datevalue(Mid(d, 61, 5) + "/" + snian + " " + Mid(t, 61, 5)); //6/22"夏至"
    gh[13] = datevalue(Mid(d, 66, 5) + "/" + snian + " " + Mid(t, 66, 5)); //7/8"小暑"
    gh[14] = datevalue(Mid(d, 71, 5) + "/" + snian + " " + Mid(t, 71, 5)); //7/23"大暑"
    gh[15] = datevalue(Mid(d, 76, 5) + "/" + snian + " " + Mid(t, 76, 5)); //8/8"立秋"
    gh[16] = datevalue(Mid(d, 81, 5) + "/" + snian + " " + Mid(t, 81, 5)); //8/24"处暑"
    gh[17] = datevalue(Mid(d, 86, 5) + "/" + snian + " " + Mid(t, 86, 5)); //9/8"白露"
    gh[18] = datevalue(Mid(d, 91, 5) + "/" + snian + " " + Mid(t, 91, 5)); //9/23"秋分"
    gh[19] = datevalue(Mid(d, 96, 5) + "/" + snian + " " + Mid(t, 96, 5)); //10/9"寒露"
    gh[20] = datevalue(Mid(d, 101, 5) + "/" + snian + " " + Mid(t, 101, 5)); //10/24"霜降"
    gh[21] = datevalue(Mid(d, 106, 5) + "/" + snian + " " + Mid(t, 106, 5)); //11/8"立冬"
    gh[22] = datevalue(Mid(d, 111, 5) + "/" + snian + " " + Mid(t, 111, 5)); //11/23"小雪"
    gh[23] = datevalue(Mid(d, 116, 5) + "/" + snian + " " + Mid(t, 116, 5)); //12/7"大雪
    gh[24] = datevalue(Mid(d, 121, 5) + "/" + snian + " " + Mid(t, 121, 5)); //12/22"冬至"
    gh[25] = datevalue("1/1/" + (Math.floor(snian) + 1) + " " + "00:00"); //"大雪节内
    //--------------------------------------------------------------------
    if (nlyj >= gh[2] && nlyj < gh[4]) {
        gihe = "子01";
    } //十二月
    if (nlyj >= gh[4] && nlyj < gh[6]) {
        gihe = "亥12";
    } //正月
    if (nlyj >= gh[6] && nlyj < gh[8]) {
        gihe = "戌11";
    } //二月
    if (nlyj >= gh[8] && nlyj < gh[10]) {
        gihe = "酉10";
    } //三月
    if (nlyj >= gh[10] && nlyj < gh[12]) {
        gihe = "申09";
    } //四月
    if (nlyj >= gh[12] && nlyj < gh[14]) {
        gihe = "未08";
    } //五月
    if (nlyj >= gh[14] && nlyj < gh[16]) {
        gihe = "午07";
    } //六月
    if (nlyj >= gh[16] && nlyj < gh[18]) {
        gihe = "巳06";
    } //七月
    if (nlyj >= gh[18] && nlyj < gh[20]) {
        gihe = "辰05";
    } //八月
    if (nlyj >= gh[20] && nlyj < gh[22]) {
        gihe = "卯04";
    } //九月
    if (nlyj >= gh[22] && nlyj < gh[24]) {
        gihe = "寅03";
    } //十月
    if (nlyj >= gh[24] && nlyj < gh[25]) {
        gihe = "丑02";
    } //十一月*
    if (nlyj >= gh[0] && nlyj < gh[2]) {
        gihe = "丑02";
    } //十一月*
    savethefunction_rvar = gihe;
    return savethefunction_rvar;
}

function gn(e) {
    savethefunction_rvar = "";
    if (e == "甲") {
        savethefunction_rvar = 1;
    }
    if (e == "乙") {
        savethefunction_rvar = 2;
    }
    if (e == "丙") {
        savethefunction_rvar = 3;
    }
    if (e == "丁") {
        savethefunction_rvar = 4;
    }
    if (e == "戊") {
        savethefunction_rvar = 5;
    }
    if (e == "己") {
        savethefunction_rvar = 6;
    }
    if (e == "庚") {
        savethefunction_rvar = 7;
    }
    if (e == "辛") {
        savethefunction_rvar = 8;
    }
    if (e == "壬") {
        savethefunction_rvar = 9;
    }
    if (e == "癸") {
        savethefunction_rvar = 10;
    }
    return savethefunction_rvar;
}
function zn(z) {
    savethefunction_rvar = "";
    if (z == "子") {
        savethefunction_rvar = 1;
    }
    if (z == "丑") {
        savethefunction_rvar = 2;
    }
    if (z == "寅") {
        savethefunction_rvar = 3;
    }
    if (z == "卯") {
        savethefunction_rvar = 4;
    }
    if (z == "辰") {
        savethefunction_rvar = 5;
    }
    if (z == "巳") {
        savethefunction_rvar = 6;
    }
    if (z == "午") {
        savethefunction_rvar = 7;
    }
    if (z == "未") {
        savethefunction_rvar = 8;
    }
    if (z == "申") {
        savethefunction_rvar = 9;
    }
    if (z == "酉") {
        savethefunction_rvar = 10;
    }
    if (z == "戌") {
        savethefunction_rvar = 11;
    }
    if (z == "亥") {
        savethefunction_rvar = 12;
    }
    return savethefunction_rvar;
}

function mstr(c) {
    savethefunction_rvar = "";
    if (c == "鼠") {
        savethefunction_rvar = "子";
    } else if (c == "牛") {
        savethefunction_rvar = "丑";
    } else if (c == "虎") {
        savethefunction_rvar = "寅";
    } else if (c == "兔") {
        savethefunction_rvar = "卯";
    } else if (c == "龙") {
        savethefunction_rvar = "辰";
    } else if (c == "蛇") {
        savethefunction_rvar = "巳";
    } else if (c == "马") {
        savethefunction_rvar = "午";
    } else if (c == "羊") {
        savethefunction_rvar = "未";
    } else if (c == "猴") {
        savethefunction_rvar = "申";
    } else if (c == "鸡") {
        savethefunction_rvar = "酉";
    } else if (c == "狗") {
        savethefunction_rvar = "戌";
    } else {
        savethefunction_rvar = "亥";
    }
    return savethefunction_rvar;
}
function kwstr(a, b) {
    savethefunction_rvar = "";
    var ssxs;
    ssxs = a - b;
    if (ssxs < 0) {
        ssxs = ssxs + 12;
    } else {
        ssxs = ssxs;
    }
    if (ssxs == 0) {
        savethefunction_rvar = "<b>旬空：</b>戌亥";
    } else if (ssxs == 10) {
        savethefunction_rvar = "<b>旬空：</b>申酉";
    } else if (ssxs == 8) {
        savethefunction_rvar = "<b>旬空：</b>午未";
    } else if (ssxs == 6) {
        savethefunction_rvar = "<b>旬空：</b>辰巳";
    } else if (ssxs == 4) {
        savethefunction_rvar = "<b>旬空：</b>寅卯";
    } else {
        savethefunction_rvar = "<b>旬空：</b>子丑";
    }
    return savethefunction_rvar;
}
function xing(ez) {
    savethefunction_rvar = "";
    if (ez == "子") {
        savethefunction_rvar = "卯";
    }
    if (ez == "丑") {
        savethefunction_rvar = "戌";
    }
    if (ez == "寅") {
        savethefunction_rvar = "巳";
    }
    if (ez == "卯") {
        savethefunction_rvar = "子";
    }
    if (ez == "巳") {
        savethefunction_rvar = "申";
    }
    if (ez == "未") {
        savethefunction_rvar = "丑";
    }
    if (ez == "申") {
        savethefunction_rvar = "寅";
    }
    if (ez == "戌") {
        savethefunction_rvar = "未";
    }
    if (ez == "辰") {
        savethefunction_rvar = "戌";
    }
    if (ez == "午") {
        savethefunction_rvar = "子";
    }
    if (ez == "酉") {
        savethefunction_rvar = "卯";
    }
    if (ez == "亥") {
        savethefunction_rvar = "巳";
    }
    return savethefunction_rvar;
}
function gfs(g) {
    savethefunction_rvar = "";
    switch (g) {
    case "甲":
        savethefunction_rvar = 1;
        break;
    case "乙":
        savethefunction_rvar = 2;
        break;
    case "丙":
        savethefunction_rvar = 3;
        break;
    case "丁":
        savethefunction_rvar = 4;
        break;
    case "戊":
        savethefunction_rvar = 5;
        break;
    case "己":
        savethefunction_rvar = 6;
        break;
    case "庚":
        savethefunction_rvar = 7;
        break;
    case "辛":
        savethefunction_rvar = 8;
        break;
    case "壬":
        savethefunction_rvar = 9;
        break;
    case "癸":
        savethefunction_rvar = 10;
    }

    return savethefunction_rvar;
}
function yueliangstr(y) {
    savethefunction_rvar = "";
    if (y == 30 || y == 1 || y == 2) {
        savethefunction_rvar = "酉";
    }
    if (y == 3 || y == 4) {
        savethefunction_rvar = "申";
    }
    if (y == 5 || y == 6 || y == 7) {
        savethefunction_rvar = "未";
    }
    if (y == 8 || y == 9) {
        savethefunction_rvar = "午";
    }
    if (y == 10 || y == 11 || y == 12) {
        savethefunction_rvar = "巳";
    }
    if (y == 13 || y == 14) {
        savethefunction_rvar = "辰";
    }
    if (y == 15 || y == 16 || y == 17) {
        savethefunction_rvar = "卯";
    }
    if (y == 18 || y == 19) {
        savethefunction_rvar = "寅";
    }
    if (y == 20 || y == 21 || y == 22) {
        savethefunction_rvar = "丑";
    }
    if (y == 23 || y == 24) {
        savethefunction_rvar = "子";
    }
    if (y == 25 || y == 26 || y == 27) {
        savethefunction_rvar = "亥";
    }
    if (y == 28 || y == 29) {
        savethefunction_rvar = "戌";
    }
    return savethefunction_rvar;
}

//计算门迫==========================================
function mkz(m, gs) {
    savethefunction_rvar = "";
    //计算门迫----------------------------------------------------------------------------------------------------------   
    if (gs == 1 && m == "生") {
        savethefunction_rvar = "<span style='background:#00FFFF;'>" + "生" + "</span>";
    } else if (gs == 1 && m == "死") {
        savethefunction_rvar = "<span style='background:#00FFFF;'>" + "死" + "</span>";
    } else if (gs == 2 && m == "伤") {
        savethefunction_rvar = "<span style='background:#00FFFF;'>" + "伤" + "</span>";
    } else if (gs == 2 && m == "杜") {
        savethefunction_rvar = "<span style='background:#00FFFF;'>" + "杜" + "</span>";
    } else if (gs == 3 && m == "开") {
        savethefunction_rvar = "<span style='background:#00FFFF;'>" + "开" + "</span>";
    } else if (gs == 3 && m == "惊") {
        savethefunction_rvar = "<span style='background:#00FFFF;'>" + "惊" + "</span>";
    } else if (gs == 4 && m == "开") {
        savethefunction_rvar = "<span style='background:#00FFFF;'>" + "开" + "</span>";
    } else if (gs == 4 && m == "惊") {
        savethefunction_rvar = "<span style='background:#00FFFF;'>" + "惊" + "</span>";
    } else if (gs == 6 && m == "伤") {
        savethefunction_rvar = "<span style='background:#00FFFF;'>" + "伤" + "</span>";
    } else if (gs == 6 && m == "杜") {
        savethefunction_rvar = "<span style='background:#00FFFF;'>" + "杜" + "</span>";
    } else if (gs == 5 && m == "休") {
        savethefunction_rvar = "<span style='background:#00FFFF;'>" + "休" + "</span>";
    } else if (gs == 7 && m == "景") {
        savethefunction_rvar = "<span style='background:#00FFFF;'>" + "景" + "</span>";
    } else if (gs == 8 && m == "景") {
        savethefunction_rvar = "<span style='background:#00FFFF;'>" + "景" + "</span>";
    } else {
        savethefunction_rvar = m;
    }
    return savethefunction_rvar;
}

//计算击刑==============================================
//戊在震宫，己在坤宫，庚在艮宫，辛在离宫，壬癸在巽宫。   
function jxkza(y, gs) {
    savethefunction_rvar = "";
    if (y == "戊" && gs == 3) {
        savethefunction_rvar = "<span style='background:#FF0000';>" + "戊</span>";
    } else if (y == "己" && gs == 6) {
        savethefunction_rvar = "<span style='background:#FF0000';>" + "己</span>";
    } else if (y == "庚" && gs == 2) {
        savethefunction_rvar = "<span style='background:#FF0000';>" + "庚</span>";
    } else if (y == "辛" && gs == 5) {
        savethefunction_rvar = "<span style='background:#FF0000';>" + "辛</span>";
    } else if (y == "壬" && gs == 4) {
        savethefunction_rvar = "<span style='background:#FF0000';>" + "壬</span>";
    } else if (y == "癸" && gs == 4) {
        savethefunction_rvar = "<span style='background:#FF0000';>" + "癸</span>";
    } else {
        savethefunction_rvar = y;
    }
    return savethefunction_rvar;
}

//计算击刑2==============================================
//戊在震宫，己在坤宫，庚在艮宫，辛在离宫，壬癸在巽宫。   
function jxkza2(y, gs) {
    savethefunction_rvar = "";
    if (gs == 5) {
        gs = 2;
    }
    if (y == "戊" && gs == 3) {
        savethefunction_rvar = "<span style='background:#FF0000';>" + "戊</span>";
    } else if (y == "己" && gs == 2) {
        savethefunction_rvar = "<span style='background:#FF0000';>" + "己</span>";
    } else if (y == "庚" && gs == 8) {
        savethefunction_rvar = "<span style='background:#FF0000';>" + "庚</span>";
    } else if (y == "辛" && gs == 9) {
        savethefunction_rvar = "<span style='background:#FF0000';>" + "辛</span>";
    } else if (y == "壬" && gs == 4) {
        savethefunction_rvar = "<span style='background:#FF0000';>" + "壬</span>";
    } else if (y == "癸" && gs == 4) {
        savethefunction_rvar = "<span style='background:#FF0000';>" + "癸</span>";
    } else {
        savethefunction_rvar = y;
    }
    return savethefunction_rvar;
}

//计算冲===================================================
//辛在坎宫，庚在艮宫，戊在离宫，己在巽宫，癸在坤宫，壬在乾宫。
function chong(y, gs) {
    savethefunction_rvar = "";

    if (y == "辛" && gs == 1) {
        savethefunction_rvar = "<span style='background:#6699FF';>" + "辛</span>";
    } else if (y == "己" && gs == 4) {
        savethefunction_rvar = "<span style='background:#6699FF';>" + "己</span>";
    } else if (y == "庚" && gs == 2) {
        savethefunction_rvar = "<span style='background:#6699FF';>" + "庚</span>";
    } else if (y == "壬" && gs == 8) {
        savethefunction_rvar = "<span style='background:#6699FF';>" + "壬</span>";
    } else if (y == "癸" && gs == 6) {
        savethefunction_rvar = "<span style='background:#6699FF';>" + "癸</span>";
    } else if (y == "戊" && gs == 5) {
        savethefunction_rvar = "<span style='background:#6699FF';>" + "戊</span>";
    } else {
        savethefunction_rvar = y;
    }
    return savethefunction_rvar;
}

//计算冲2===================================================
//辛在坎宫，庚在艮宫，戊在离宫，己在巽宫，癸在坤宫，壬在乾宫。
function chong2(y, gs) {
    savethefunction_rvar = "";
    if (gs == 5) {
        gs = 2;
    }
    if (y == "辛" && gs == 1) {
        savethefunction_rvar = "<span style='background:#6699FF';>" + "辛</span>";
    } else if (y == "己" && gs == 4) {
        savethefunction_rvar = "<span style='background:#6699FF';>" + "己</span>";
    } else if (y == "庚" && gs == 8) {
        savethefunction_rvar = "<span style='background:#6699FF';>" + "庚</span>";
    } else if (y == "壬" && gs == 6) {
        savethefunction_rvar = "<span style='background:#6699FF';>" + "壬</span>";
    } else if (y == "癸" && gs == 2) {
        savethefunction_rvar = "<span style='background:#6699FF';>" + "癸</span>";
    } else if (y == "戊" && gs == 9) {
        savethefunction_rvar = "<span style='background:#6699FF';>" + "戊</span>";
    } else {
        savethefunction_rvar = y;
    }
    return savethefunction_rvar;
}

//计算破==================================================
//壬在艮宫，辛在震宫，庚在巽宫，*己在坤宫，戊在兑宫，癸在乾宫
function po(y, gs) {
    savethefunction_rvar = "";
    if (y == "辛" && gs == 3) {
        savethefunction_rvar = "<span style='background:#FF00FF';>" + "辛</span>";
    } else if (y == "庚" && gs == 4) {
        savethefunction_rvar = "<span style='background:#FF00FF';>" + "庚</span>";
    } else if (y == "壬" && gs == 2) {
        savethefunction_rvar = "<span style='background:#FF00FF';>" + "壬</span>";
    } else if (y == "癸" && gs == 8) {
        savethefunction_rvar = "<span style='background:#FF00FF';>" + "癸</span>";
    } else if (y == "戊" && gs == 7) {
        savethefunction_rvar = "<span style='background:#FF00FF';>" + "戊</span>";
    } else {
        savethefunction_rvar = y;
    }
    return savethefunction_rvar;
}

//计算破2==================================================
//壬在艮宫，辛在震宫，庚在巽宫，*己在坤宫，戊在兑宫，癸在乾宫
function po2(y, gs) {
    savethefunction_rvar = "";
    if (gs == 5) {
        gs = 2;
    }
    if (y == "辛" && gs == 3) {
        savethefunction_rvar = "<span style='background:#FF00FF';>" + "辛</span>";
    } else if (y == "庚" && gs == 4) {
        savethefunction_rvar = "<span style='background:#FF00FF';>" + "庚</span>";
    } else if (y == "壬" && gs == 8) {
        savethefunction_rvar = "<span style='background:#FF00FF';>" + "壬</span>";
    } else if (y == "癸" && gs == 6) {
        savethefunction_rvar = "<span style='background:#FF00FF';>" + "癸</span>";
    } else if (y == "戊" && gs == 7) {
        savethefunction_rvar = "<span style='background:#FF00FF';>" + "戊</span>";
    } else {
        savethefunction_rvar = y;
    }

    return savethefunction_rvar;
}

//计算害==================================================
//壬在震宫，辛在艮宫，庚在乾宫，己在兑宫，戊在坤宫，癸在巽宫
function hai(y, gs) {
    savethefunction_rvar = "";
    if (y == "辛" && gs == 2) {
        savethefunction_rvar = "<span style='background:#C0C0C0';>" + "辛</span>";
    } else if (y == "己" && gs == 7) {
        savethefunction_rvar = "<span style='background:#C0C0C0';>" + "己</span>";
    } else if (y == "庚" && gs == 8) {
        savethefunction_rvar = "<span style='background:#C0C0C0';>" + "庚</span>";
    } else if (y == "壬" && gs == 3) {
        savethefunction_rvar = "<span style='background:#C0C0C0';>" + "壬</span>";
    } else if (y == "戊" && gs == 6) {
        savethefunction_rvar = "<span style='background:#C0C0C0';>" + "戊</span>";
    } else {
        savethefunction_rvar = y;
    }
    return savethefunction_rvar;
}

//壬在震宫，辛在艮宫，庚在乾宫，己在兑宫，戊在坤宫，癸在巽宫
function hai2(y, gs) {
    savethefunction_rvar = "";
    if (gs == 5) {
        gs = 2;
    }
    if (y == "辛" && gs == 8) {
        savethefunction_rvar = "<span style='background:#C0C0C0';>" + "辛</span>";
    } else if (y == "己" && gs == 7) {
        savethefunction_rvar = "<span style='background:#C0C0C0';>" + "己</span>";
    } else if (y == "庚" && gs == 6) {
        savethefunction_rvar = "<span style='background:#C0C0C0';>" + "庚</span>";
    } else if (y == "壬" && gs == 3) {
        savethefunction_rvar = "<span style='background:#C0C0C0';>" + "壬</span>";
    } else if (y == "戊" && gs == 2) {
        savethefunction_rvar = "<span style='background:#C0C0C0';>" + "戊</span>";
    } else {
        savethefunction_rvar = y;
    }
    return savethefunction_rvar;
}

//计算鬼==================================================
//庚在震宫，甲在艮宫，丙在乾宫，丁在兑宫，戊己在坎宫，辛在巽宫，壬癸在离宫，乙在坤宫
function guis(y, gs) {
    savethefunction_rvar = "";
    if (y == "辛" && gs == 4) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "辛</span>";
    } else if (y == "己" && gs == 1) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "己</span>";
    } else if (y == "戊" && gs == 1) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "戊</span>";
    } else if (y == "庚" && gs == 3) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "庚</span>";
    } else if (y == "壬" && gs == 5) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "壬</span>";
    } else if (y == "癸" && gs == 5) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "癸</span>";
    } else if (y == "乙" && gs == 6) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "乙</span>";
    } else if (y == "丁" && gs == 7) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "丁</span>";
    } else if (y == "丙" && gs == 8) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "丙</span>";
    } else {
        savethefunction_rvar = y;
    }
    return savethefunction_rvar;
}

//=========================================================
//庚在震宫，甲在艮宫，丙在乾宫，丁在兑宫，戊己在坎宫，辛在巽宫，壬癸在离宫，乙在坤宫
function guis2(y, gs) {
    savethefunction_rvar = "";
    if (gs == 5) {
        gs = 2;
    }
    if (y == "辛" && gs == 4) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "辛</span>";
    } else if (y == "己" && gs == 1) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "己</span>";
    } else if (y == "戊" && gs == 1) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "戊</span>";
    } else if (y == "庚" && gs == 3) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "庚</span>";
    } else if (y == "壬" && gs == 9) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "壬</span>";
    } else if (y == "癸" && gs == 9) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "癸</span>";
    } else if (y == "乙" && gs == 2) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "乙</span>";
    } else if (y == "丁" && gs == 7) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "丁</span>";
    } else if (y == "丙" && gs == 6) {
        savethefunction_rvar = "<span style='background: #CCFFCC';>" + "丙</span>";
    } else {
        savethefunction_rvar = y;
    }
    return savethefunction_rvar;
}

//计算墓==================================================
//丁己在艮宫，乙戊在乾宫，壬在巽宫，甲在坤宫
function mus(y, gs) {
    savethefunction_rvar = "";
    if (y == "丁" && gs == 2) {
        savethefunction_rvar = "<span style='background: #ffff00';>" + "丁</span>";
    } else if (y == "己" && gs == 2) {
        savethefunction_rvar = "<span style='background: #ffff00';>" + "己</span>";
    } else if (y == "戊" && gs == 8) {
        savethefunction_rvar = "<span style='background: #ffff00';>" + "戊</span>";
    } else if (y == "乙" && gs == 8) {
        savethefunction_rvar = "<span style='background: #ffff00';>" + "乙</span>";
    } else if (y == "符" && gs == 6) {
        savethefunction_rvar = "<span style='background: #ffff00';>" + "符</span>";
    } else {
        savethefunction_rvar = y;
    }
    return savethefunction_rvar;
}

//丁己在艮宫，乙戊在乾宫，壬在巽宫，甲在坤宫
function mus2(y, gs) {
    savethefunction_rvar = "";
    if (gs == 5) {
        gs = 2;
    }
    if (y == "丁" && gs == 8) {
        savethefunction_rvar = "<span style='background: #ffff00';>" + "丁</span>";
    } else if (y == "己" && gs == 8) {
        savethefunction_rvar = "<span style='background: #ffff00';>" + "己</span>";
    } else if (y == "戊" && gs == 6) {
        savethefunction_rvar = "<span style='background: #ffff00';>" + "戊</span>";
    } else if (y == "乙" && gs == 6) {
        savethefunction_rvar = "<span style='background: #ffff00';>" + "乙</span>";
    } else if (y == "符" && gs == 2) {
        savethefunction_rvar = "<span style='background: #ffff00';>" + "符</span>";
    } else {
        savethefunction_rvar = y;
    }
    return savethefunction_rvar;
}

//计算败==================================================
//癸在艮宫，庚在离宫，乙在巽宫，己在坤宫，丙戊在震宫，壬在兑宫，辛在乾宫
function bai(y, gs) {
    savethefunction_rvar = "";
    if (y == "癸" && gs == 2) {
        savethefunction_rvar = "<span style='background: #996633';>" + "癸</span>";
    } else if (y == "己" && gs == 6) {
        savethefunction_rvar = "<span style='background: #996633';>" + "己</span>";
    } else if (y == "戊" && gs == 3) {
        savethefunction_rvar = "<span style='background: #996633';>" + "戊</span>";
    } else if (y == "丙" && gs == 3) {
        savethefunction_rvar = "<span style='background:#996633';>" + "丙</span>";
    } else if (y == "乙" && gs == 4) {
        savethefunction_rvar = "<span style='background: #996633';>" + "乙</span>";
    } else if (y == "壬" && gs == 7) {
        savethefunction_rvar = "<span style='background: #996633';>" + "壬</span>";
    } else if (y == "庚" && gs == 5) {
        savethefunction_rvar = "<span style='background: #996633';>" + "庚</span>";
    } else if (y == "辛" && gs == 8) {
        savethefunction_rvar = "<span style='background: #996633';>" + "辛</span>";
    } else {
        savethefunction_rvar = y;
    }
    return savethefunction_rvar;
}

//癸在艮宫，庚在离宫，乙在巽宫，己在坤宫，丙戊在震宫，壬在兑宫，辛在乾宫
function bai2(y, gs) {
    savethefunction_rvar = "";
    if (gs == 5) {
        gs = 2;
    }
    if (y == "癸" && gs == 8) {
        savethefunction_rvar = "<span style='background:#996633';>" + "癸</span>";
    } else if (y == "己" && gs == 2) {
        savethefunction_rvar = "<span style='background:#996633';>" + "己</span>";
    } else if (y == "戊" && gs == 3) {
        savethefunction_rvar = "<span style='background:#996633';>" + "戊</span>";
    } else if (y == "丙" && gs == 3) {
        savethefunction_rvar = "<span style='background:#996633';>" + "丙</span>";
    } else if (y == "乙" && gs == 4) {
        savethefunction_rvar = "<span style='background:#996633';>" + "乙</span>";
    } else if (y == "壬" && gs == 7) {
        savethefunction_rvar = "<span style='background:#996633';>" + "壬</span>";
    } else if (y == "庚" && gs == 9) {
        savethefunction_rvar = "<span style='background:#996633';>" + "庚</span>";
    } else if (y == "辛" && gs == 6) {
        savethefunction_rvar = "<span style='background:#996633';>" + "辛</span>";
    } else {
        savethefunction_rvar = y;
    }
    return savethefunction_rvar;
}

//计算转宫===============================================================
//奇门运算函数==================================================
function qm2(zhuan) {
    savethefunction_rvar = "";
    var MJu, nga = createMultiDimArray('10'),
    nzb = createMultiDimArray('12');
    nga[1] = "甲";
    nga[2] = "乙";
    nga[3] = "丙";
    nga[4] = "丁";
    nga[5] = "戊";
    nga[6] = "己";
    nga[7] = "庚";
    nga[8] = "辛";
    nga[9] = "壬";
    nga[10] = "癸";
    nzb[1] = "子";
    nzb[2] = "丑";
    nzb[3] = "寅";
    nzb[4] = "卯";
    nzb[5] = "辰";
    nzb[6] = "巳";
    nzb[7] = "午";
    nzb[8] = "未";
    nzb[9] = "申";
    nzb[10] = "酉";
    nzb[11] = "戌";
    nzb[12] = "亥";
    var y, m, mm, r, t, f, ju, bzstr;
    y = ComboBox1.childNodes[0].value;
    m = ComboBox2.childNodes[0].value;
    r = ComboBox3.childNodes[0].value;
    t = ComboBox4.childNodes[0].value;
    f = ComboBox5.childNodes[0].value;
    ju = ComboBox7.childNodes[0].value;
    mu = ComboBox6.childNodes[0].value;
    mm = m;
    //计算年干支----------------------------------------------------------
    //计算年干支==================================================
    var ntstr = createMultiDimArray('2'),
    ngz,
    strdates,
    nriziss;
    var nlyjx;
    ntstr[1] = nstr(_jsCint(y));
    ntstr[2] = tnstr(_jsCint(y));
    strdates = y + "/" + m + "/" + r + " " + bhsz(t) + ":" + bhsz(f);
    nlyjx = CStr(strdates);
    nriziss = nrizis(y, nlyjx, ntstr[1], ntstr[2]);
    var nlyjc, nrizisc, nlyjb, nrizisb;
    nlyjc = datevalue("1/1/" + y);
    nlyjb = CDate("3/1/" + y);
    nrizisc = nrizis(y, nlyjc, ntstr[1], ntstr[2]);
    nrizisb = nrizis(y, nlyjb, ntstr[1], ntstr[2]);
    //计算年干序数
    gxa = gan(nriziss);
    //计算年地支序数
    zya = zhi(nriziss);
    ngz = nga[gxa] + nzb[zya];
    //修正春节
    var zyc, zyb;
    zyc = zhi(nrizisc);
    zyb = zhi(nrizisb);
    //计算月干支-----------------------------------------------------------
    //计算月干支========================================
    var yueganzis, rgz;
    yueganzis = yueganzi(y, nlyjx, nga[gxa], "顺", ntstr[1], ntstr[2], 1);
    //计算日干支========================================
    var rizisw, rgx, rzy;
    rizisw = rizisba(y, m, r, t);
    rgx = gan(rizisw);
    rzy = zhi(rizisw);
    rgz = nga[rgx] + nzb[rzy];
    //计算时干支========================================
    var sgzs, sgxs;
    var sz, rg, sg, sgz, ksz;
    sgzs = sgzx(Math.floor(t));
    sz = nzb[sgzs];
    ksz = sz;
    rg = nga[rgx];
    sgxs = sgx(rg, sgzs);
    sg = nga[sgxs];
    sgz = sg + sz;
    //计算刻干支----------------------------------------------------------------
    var kestr, kg, kz, kettr, kmo;
    kestr = "";
    kettr = "";
    //刻干支----------------------------------------------------------------
    kmo = "<b>时盘</b>";
    if (ju == "刻家") {
        kestr = kxstr(Math.floor(t), sg, Math.floor(f));
        //获得刻干刻支--------
        kg = Mid(kestr, 1, 1);
        kz = Mid(kestr, 2, 1);
        sgzs = zfs(kz);
        sgxs = tngx(kg);
        sg = kg;
        sz = kz;
        kettr = kestr + "<b>刻</b>";
        kmo = "<b>刻盘</b>";
    }

    //计算农历===========================================
    //公历转化农历并显示农历－－－－－－－－－－－－－－－－－－－－－－－－－
    var cMd, crq, cyq, cMm;
    if (t == 23) {
        cMd = Math.floor(r) + 1;
        if (cMd > 31) {
            cMd = 1;
        }
        if (Math.floor(r) + 1 > 31 && m < 12) {
            cMm = Math.floor(m) + 1;
            if (cMm > 12) {
                cMm = 1;
            }
        } else {
            cMm = m;
        }
        //If r=31 Then cMd=1
        var cnlstr;
        cnlstr = nl(y, cMm, cMd, 1);
        if (Mid(cnlstr, 1, 1) == "闰") {
            cyq = Math.floor(Mid(cnlstr, 2, 2));
            crq = Math.floor(Mid(cnlstr, 5, 2));
        } else {
            cyq = Math.floor(Mid(cnlstr, 1, 2));
            crq = Math.floor(Mid(cnlstr, 4, 2));
        }
    }
    //------------------------------------------------------------------------
    var nlstr, hnlstr;
    nlstr = nl(y, m, r, 1);
    //将农历汉字转化为数字－－－－－－－－－－－－－－－－－－－－－－－－－－
    var nq, yq, rq, sq;
    if (Mid(nlstr, 1, 1) == "闰") {
        yq = Math.floor(Mid(nlstr, 2, 2));
        rq = Math.floor(Mid(nlstr, 5, 2));
    } else {
        yq = Math.floor(Mid(nlstr, 1, 2));
        rq = Math.floor(Mid(nlstr, 4, 2));
    }
    if (t == 23) {
        nlstr = cnlstr;
    } else {
        nlstr = nlstr;
    }
    //要获得每月最大的rq-------------------------------------------
    //-------------------------------------------------------------
    if (Math.floor(t) >= 23) {
        rq = rq + 1;
        if (crq == 1) {
            rq = 1;
            if (yq != "闰") {
                yq = yq + 1;
            } else {
                yq = yq - 1;
            }
        }
    }
    //计算年干支－－－－－－－－－－－－－－－－－－
    var t_gzstr;
    //计算年和时地支序数
    nq = zfs(nzb[zya]);
    //修正每年的年支按春节换=========================
    var nlnstr;
    if (yq == 12) {
        nq = zfs(nzb[zya]);
        nlnstr = nzb[zya];
    } else if (yq == 1) { //当春节先到立春后到
        nq = zfs(nzb[zyb]);
        nlnstr = nzb[zyb];
    } else {
        nlnstr = nzb[zya];
    }
    sq = zfs(ksz);
    //判断节气－－－－－－－－－－－－－－－－－－－－－
    //Dim jqstry
    //jqstry = jqstrt(y,nlyjx,ntstr(1),ntstr(2)) 
    //计算时旬空－－－－－－－－－－－－－－－－－－－
    var ssxs, ss, xs;
    var xunk, kkk = createMultiDimArray('8'),
    xshou;
    var sgyt;
    //----------------------------------
    ssxs = sgzs - sgxs;
    if (ssxs < 0) {
        ssxs = ssxs + 12;
    } else {
        ssxs = ssxs;
    }
    if (ssxs == 0) {
        ss = sgxs;
        xs = 1;
        xunk = "(戌亥)";
        xshou = "甲子戊";
        kkk[8] = "○";
        sgyt = "戊";
    } else if (ssxs == 10) {
        ss = sgxs + 10;
        xs = 2;
        xunk = "(申酉)";
        xshou = "甲戌己";
        kkk[7] = "○";
        sgyt = "己";
    } else if (ssxs == 8) {
        ss = sgxs + 20;
        xs = 3;
        xunk = "(午未)";
        xshou = "甲申庚";
        kkk[5] = "○";
        kkk[6] = "○";
        sgyt = "庚";
    } else if (ssxs == 6) {
        ss = sgxs + 30;
        xs = 4;
        xunk = "(辰巳)";
        xshou = "甲午辛";
        kkk[4] = "○";
        sgyt = "辛";
    } else if (ssxs == 4) {
        ss = sgxs + 40;
        xs = 5;
        xunk = "(寅卯)";
        xshou = "甲辰壬";
        kkk[3] = "○";
        sgyt = "壬";
    } else {
        ss = sgxs + 50;
        xs = 6;
        xunk = "(子丑)";
        xshou = "甲寅癸";
        kkk[1] = "○";
        kkk[2] = "○";
        sgyt = "癸";
    }
    var vu;
    for (vu = 1; vu <= 8; vu++) {
        if (kkk[vu] == "○") {
            kkk[vu] = "<font color=#33CC33>〇</FONT>";
        } else {
            kkk[vu] = "　";
        }
    }
    //计算马星------------------------------------------------------   
    //Dim sgz   
    var ma = createMultiDimArray('4');
    //sgz = Mid(gzstr, 11, 1)   
    if (sz == "申" || sz == "子" || sz == "辰") {
        ma[1] = "<font color='#FFFF00'><span style=background:#FF0000; >马</span></font>";
        ma[2] = "　";
        ma[3] = "　";
        ma[4] = "　";
    } else if (sz == "巳" || sz == "酉" || sz == "丑") {
        ma[1] = "　";
        ma[2] = "<font color='#FFFF00'><span style=background:#FF0000; >马</span></font>";
        ma[3] = "　";
        ma[4] = "　";
    } else if (sz == "亥" || sz == "卯" || sz == "未") {
        ma[1] = "　";
        ma[2] = "　";
        ma[3] = "<font color='#FFFF00'><span style=background:#FF0000; >马</span></font>";
        ma[4] = "　";
    } else {
        ma[1] = "　";
        ma[2] = "　";
        ma[3] = "　";
        ma[4] = "<font color='#FFFF00'><span style=background:#FF0000; >马</span></font>";
    }
    for (v = 1; v <= 4; v++) {
        if (ma[v] == "马") {
            ma[v] = "<font color='#FFFF00'><span style='background-color: #FF0000;'>马</span></font>";
            break;
        }
    }
    //计算阴阳＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝DATEDIFF("n", Cdate(1/1/1921), nlyjx)
    var jqstr = createMultiDimArray('2'),
    yinyang;
    var jqp = createMultiDimArray('2');
    jqp[2] = CDate(Mid(ntstr[1], 121, 5) + "/" + y + " " + Mid(ntstr[2], 121, 5));
    jqp[1] = CDate(Mid(ntstr[1], 61, 5) + "/" + y + " " + Mid(ntstr[2], 61, 5));

    if (datediff("n", nlyjc, nlyjx) >= datediff("n", nlyjc, jqp[1]) && datediff("n", nlyjc, nlyjx) < datediff("n", nlyjc, jqp[2])) {
        yinyang = "阴";
    } else {
        yinyang = "阳";
    }
    //	 '计算天三门地四户--------------------------------------------------------
    //获得时支------------------------
    //"<font color=#0000FF>休</font>"
    var sihustr;
    sihustr = "建除满平定执破危成收开闭";
    //计算地户------------------------------------------
    var dihu = createMultiDimArray('12');
    var dh;

    for (i = 1; i <= 12; i++) {
        dh = i - zfs(sz) + 1;
        if (dh <= 0) {
            dh = dh + 12;
        } else {
            dh = dh;
        }
        dihu[i] = "<font color=#0000FF>" + Mid(sihustr, dh, 1) + "</font>";
    }
    //计算天门=====================================================
    //获得月将
    var yjstr;
    yjstr = Mid(yjsjsx(y, nlyjx, ntstr[1], ntstr[2]), 1, 1);
    //计算天盘＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    var yjs, yjxs, tps = createMultiDimArray('12');
    yjs = zfs(yjstr);
    yjxs = sgzs - yjs;
    if (yjxs < 1) {
        yjxs = yjxs + 12;
    } else {
        yjxs = yjxs;
    }
    var tp = createMultiDimArray('12');
    for (i = 1; i <= 12; i++) {
        if (i - yjxs < 1) {
            tps[i] = i - yjxs + 12;
        } else {
            tps[i] = i - yjxs;
        }
        var tpd;
        tpd = tps[i];
        // tp[i] = "<font color=#ff0000>" + nzb[tpd] + "</font>";
        tp[i] =  nzb[tpd] ;
    }
    //计算局=======================================
    var kq;
    kq = zfs(kz);
    if (ju == "时家") {
        kq = 0;
    }
    var jus;
    var justr;
    var jumoxing;
    if (mu == "道家") {
        jus = ((nq + yq + rq + sq + kq * 1) % (9 * 1));
        if (jus == 0) {
            jus = 9;
        }
        justr = fjjs(yinyang, jus);
        jumoxing = "道家";
    } else {
        jus = Mid(mu, 2, 1);
        justr = mu;
        yinyang = Mid(mu, 1, 1);
        jumoxing = "道家";
    }
    //计算天马---------------------------------------------
    var tm = createMultiDimArray('6');
    var tmno;
    tmno = yq;
    if (tmno > 6) {
        tmno = ((yq * 1) % (6 * 1));
    }
    if (tmno == 0) {
        tmno = 6;
    }
    tm[tmno] = "◆";
    for (i = 1; i <= 6; i++) {
        if (tm[i] != "◆") {
            tm[i] = "　";
        }
    }
    var tmstr, tmm;
    tmstr = "午申戌子寅辰";
    tmm = Mid(tmstr, tmno, 1);
    //计算地盘仪－－－－－－－－－－－－－－－－－－
    var df = createMultiDimArray('9');
    df[1] = "戊";
    df[2] = "己";
    df[3] = "庚";
    df[4] = "辛";
    df[5] = "壬";
    df[6] = "癸";
    df[7] = "丁";
    df[8] = "丙";
    df[9] = "乙";

    var yi;
    var dgs = createMultiDimArray('9');
    if (yinyang == "阳") {
        for (i = 1; i <= 9; i++) {
            if (i - jus + 1 < 1) {
                yi = (i - jus + 1) + 9;
            } else {
                yi = i - jus + 1;
            }
            dgs[i] = df[yi];
        }
    } else {
        for (i = 1; i <= 9; i++) {
            if (jus - i + 1 < 1) {
                yi = (jus - i + 1) + 9;
            } else {
                yi = jus - i + 1;
            }
            dgs[i] = df[yi];
        }
    }

    //计算直符直使＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    var zfzss, dsx, gs;
    var zfstr, zsstr;
    var zf = createMultiDimArray('9'),
    zs = createMultiDimArray('9');
    zf[1] = "蓬";
    zf[2] = "芮";
    zf[3] = "冲";
    zf[4] = "辅";
    zf[5] = "禽";
    zf[6] = "心";
    zf[7] = "柱";
    zf[8] = "任";
    zf[9] = "英";
    zs[1] = "休";
    zs[2] = "死";
    zs[3] = "伤";
    zs[4] = "杜";
    zs[5] = "中";
    zs[6] = "开";
    zs[7] = "惊";
    zs[8] = "生";
    zs[9] = "景";
    zfzss = zfzs(jus, xs, yinyang);
    if (zfzss == 0) {
        zfzss = 9;
    }
    zfstr = zf[zfzss];
    zsstr = zs[zfzss];
    //计算dsx---------------------------------------
    var dsxstr, sgy;
    dsxstr = Mid("163468725", zfzss, 1);
    dsx = Math.floor(dsxstr);
    //计算直符落宫－－－－－－－－－－－－－－－－－
    //判断是何干
    var sgs;
    var sgyd;
    sgs = sgxs;
    if (sgs == 1) {
        if (xs == 1) {
            sgy = "戊";
            sgyd = "戊";
        } else if (xs == 2) {
            sgy = "己";
            sgyd = "己";
        } else if (xs == 3) {
            sgy = "庚";
            sgyd = "庚";
        } else if (xs == 4) {
            sgy = "辛";
            sgyd = "辛";
        } else if (xs == 5) {
            sgy = "壬";
            sgyd = "壬";
        } else {
            sgy = "癸";
            sgyd = "癸";
        }
    } else {
        sgy = nga[sgs];
    }

    for (gs = 1; gs <= 9; gs++) {
        if (dgs[gs] == sgy) {
            break
        }
    }
    //计算天盘星和天盘仪－－－－－－－－－－－－－－－－－－－－－－－
    //排星盘和天仪
    var td = createMultiDimArray('8');
    td[1] = dgs[1];
    td[2] = dgs[8];
    td[3] = dgs[3];
    td[4] = dgs[4];
    td[5] = dgs[9];
    td[6] = dgs[2];
    td[7] = dgs[7];
    td[8] = dgs[6];

    //排星盘和天仪
    var tygs = createMultiDimArray('8');
    var xinjs;
    var pgs;
    var pgstr;
    pgstr = Mid("163468725", gs, 1);
    pgs = Math.floor(pgstr);
    //-------------------------
    if (pgs - dsx + 1 < 1) {
        xinjs = pgs - dsx + 1 + 8;
    } else {
        xinjs = pgs - dsx + 1;
    }
    var xin = createMultiDimArray('9');
    var xings = createMultiDimArray('9');
    xin[1] = "蓬";
    xin[2] = "任";
    xin[3] = "冲";
    xin[4] = "辅";
    xin[9] = " ";
    xin[5] = "英";
    xin[6] = "芮";
    xin[7] = "柱";
    xin[8] = "心";
    var x;
    var xys;
    for (x = 1; x <= 8; x++) {
        if (x - xinjs + 1 < 1) {
            xys = (x - xinjs + 1) + 8;
        } else {
            xys = x - xinjs + 1;
        }
        xings[x] = xin[xys];
        tygs[x] = td[xys];
    }
    //求直使落宫：============================================================
    var mengs = createMultiDimArray('9');
    var mens;
    var sgxsm;
    var menjs;
    var menjsx;
    if (sgxs == 1 || sgxs == 10) {
        sgxsm = 1;
    } else {
        sgxsm = sgxs;
    }
    if (yinyang == "阳") {
        menjsx = Mid("123456789", sgxsm, 1);
    } else {
        menjsx = Mid("198765432", sgxsm, 1);
    }
    menjs = Math.floor(menjsx);
    for (i = 1; i <= 9; i++) {
        if (i - menjs + 1 < 1) {
            mens = (i - menjs + 1) + 9;
        } else {
            mens = i - menjs + 1;
        }
        mengs[i] = zs[mens];
    }
    var zsgs;
    for (zsgs = 1; zsgs <= 9; zsgs++) {
        if (mengs[zsgs] == zsstr) {
            break
        }
    }
    var zsgsc;
    zsgsc = zsgs;
    var pdsx;
    var zspgstr;
    zspgstr = Mid("163468725", zsgs, 1);
    pdsx = Math.floor(zspgstr);
    //求排宫法门********************************
    //排转盘的暗干--------------------------------------------
    var zag = createMultiDimArray('8');
    var pmen = createMultiDimArray('8');
    var pmengs = createMultiDimArray('8'),
    kpmengs = createMultiDimArray('8');
    var pmens;
    var m;
    pmen[1] = "休";
    pmen[2] = "生";
    pmen[3] = "伤";
    pmen[4] = "杜";
    pmen[5] = "景";
    pmen[6] = "死";
    pmen[7] = "惊";
    pmen[8] = "开";

    var pmenjs;
    if (pdsx - dsx > 0) {
        pmenjs = pdsx - dsx;
    } else {
        pmenjs = pdsx - dsx + 8;
    }

    for (m = 1; m <= 8; m++) {
        if (m - pmenjs > 0) {
            pmens = m - pmenjs;
        } else {
            pmens = m - pmenjs + 8;
        }
        pmengs[m] = pmen[pmens];
        kpmengs[m] = pmen[pmens];
        // zag(m) = td(pmens)  '道暗干           
    }
    //求天盘8神--------------------------------------------------
    //求天盘8神--------------------------------------------------
    var ts = createMultiDimArray('8');
    var tss;
    var tsjs;
    var tsgs = createMultiDimArray('8'),
    dtsgs = createMultiDimArray('8');

    ts[1] = "符";
    ts[2] = "蛇";
    ts[3] = "阴";
    ts[4] = "六";
    ts[5] = "白";
    ts[6] = "玄";
    ts[7] = "地";
    ts[8] = "天";

    tsjs = pgs;

    if (yinyang == "阳") {
        for (i = 1; i <= 8; i++) {
            if (i - tsjs + 1 < 1) {
                tss = (i - tsjs + 1) + 8;
            } else {
                tss = i - tsjs + 1;
            }
            tsgs[i] = ts[tss];
            dtsgs[i] = ts[tss];
        }

    } else {

        for (i = 1; i <= 8; i++) {
            if (tsjs - i + 1 < 1) {
                tss = (tsjs - i + 1) + 8;
            } else {
                tss = tsjs - i + 1;
            }
            tsgs[i] = ts[tss];
            dtsgs[i] = ts[tss];
        }
    }
    //计算暗干－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－
    var ags = createMultiDimArray('9'),
    ad = createMultiDimArray('9');
    //计算时干序数＝＝＝＝＝＝＝＝＝＝＝＝＝
    var asgxs;

    //判断时干是否和直使宫地盘奇仪一样，如果是，时干放入中宫＝＝＝＝
    if (zsgs == 5 && sgy != dgs[zsgs]) {
        zsgs = 2;
    }
    if (sgy == dgs[zsgs] || sg == "癸") {
        zsgs = 5;
    }
    if (zfstr == "禽") {
        zsgs = 5;
    }

    
    //计算时宫差＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    //Dim tl, tl1, tl2, tl3
    var sgcha, shiys;
    if (yinyang == "阳") {

        if (sgy == dgs[5] || Right(xshou, 1) == dgs[5]) {
            sgy = dgs[2];
        }
        //判断时干是否入中
        if (sgy == dgs[2] && sg == Right(xshou, 1)) {
            sgy = dgs[2];
        }
        if (tygs[1] == dgs[1] && tsgs[6] != "符") {
            sgy = Right(xshou, 1);
        }
        asgxs = agys(sgy);
        sgcha = asgxs - zsgs;
        if (sgcha < 0) {
            sgcha = sgcha + 9;
        }

        ad[1] = "戊";
        ad[2] = "己";
        ad[3] = "庚";
        ad[4] = "辛";
        ad[5] = "壬";
        ad[6] = "癸";
        ad[7] = "丁";
        ad[8] = "丙";
        ad[9] = "乙";
    } else {

        if (sgy == dgs[5] || Right(xshou, 1) == dgs[5]) {
            sgy = dgs[2];
        }
        if (sgy == dgs[2] && sg == Right(xshou, 1)) {
            sgy = dgs[2];
        }
        if (tygs[1] == dgs[1] && tsgs[6] != "符") {
            sgy = Right(xshou, 1);
        }
        asgxs = agyss(sgy);
        sgcha = asgxs - zsgs;
        if (sgcha < 0) {
            sgcha = sgcha + 9;
        }
        ad[1] = "戊";
        ad[2] = "乙";
        ad[3] = "丙";
        ad[4] = "丁";
        ad[5] = "癸";
        ad[6] = "壬";
        ad[7] = "辛";
        ad[8] = "庚";
        ad[9] = "己";
    }
    //排出各宫暗干  1-----------------------------------------
    var a;
    for (a = 1; a <= 9; a++) {
        shiys = sgcha + a;
        if (shiys > 9) {
            shiys = shiys - 9;
        }
        ags[a] = ad[shiys];
    }

    //dao排宫法暗干-------------------------------------------------
    var k, sgcxs, q;
    if (jumoxing == "道家") {
        // If pmengs(1) <> "<font color=#0000FF>休</font>" Then
        //计算时干的次序数
        //Dim sgcxs
        if (sg == "甲") {
            sg = sgyd;
        }

        for (sgcxs = 1; sgcxs <= 8; sgcxs++) {
            if (sg == td[sgcxs]) {
                break
            }
        }
        if (sgcxs == 9) {
            td[1] = dgs[1];
            td[2] = dgs[8];
            td[3] = dgs[3];
            td[4] = dgs[4];
            td[5] = dgs[9];
            td[6] = dgs[5];
            td[7] = dgs[7];
            td[8] = dgs[6];
            sgcxs = 6;
        }
        //判断如果sgy为dgs(5) 那么sgy=dgs()
        //asgxs = agys(sgy)
        sgcha = sgcxs - pdsx;
        if (sgcha < 0) {
            sgcha = sgcha + 8;
        }

        for (a = 1; a <= 8; a++) {
            shiys = sgcha + a;
            if (shiys > 8) {
                shiys = shiys - 8;
            }
            zag[a] = td[shiys];
        }
    }

    //将盘排整齐------------------------------------------------------------------------------
    var zty = createMultiDimArray('8');
    var qxy = createMultiDimArray('8');
    // Dim k, sgcxs, q
    var dty = createMultiDimArray('8');
    for (k = 1; k <= 8; k++) {
        if (xings[k] == "芮") {
            break
        }
    }
    qxy[k] = "禽";
    zty[k] = dgs[5];

    for (q = 1; q <= 8; q++) {
        if (ags[q] == dgs[2]) {
            dty[q] = dgs[5];
        } else {
            dty[q] = "　";
        }
    }
    if (sgcxs == 6) {
        dty[6] = dgs[2];
    }
    if (k == 1) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 2) {
        qxy[1] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[1] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 3) {
        qxy[2] = "　";
        qxy[1] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[1] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 4) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[1] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[1] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 5) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[1] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[1] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 6) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[1] = "　";
        qxy[7] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[1] = "　";
        zty[7] = "　";
        zty[8] = "　";
    } else if (k == 7) {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[1] = "　";
        qxy[8] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[1] = "　";
        zty[8] = "　";
    } else {
        qxy[2] = "　";
        qxy[3] = "　";
        qxy[4] = "　";
        qxy[5] = "　";
        qxy[6] = "　";
        qxy[7] = "　";
        qxy[1] = "　";
        zty[2] = "　";
        zty[3] = "　";
        zty[4] = "　";
        zty[5] = "　";
        zty[6] = "　";
        zty[7] = "　";
        zty[1] = "　";
    }
    //中门转换为死门
    if (zsstr == "中") {
        zsstr = "死";
    }

    var t_str, t_gstr, pan = createMultiDimArray('3'),
    nlyear;
    t_str = "<b>公元：</b>" + y + "<b>年</b>" + mm + "<b>月</b>" + r + "<b>日</b>" + t + "<b>时</b>" + f + "<b>分</b>" + "　" + justr + "<b>局</b>" + "　";
     t_gstr = "<b>干支：</b><sapn class='fw'>" + Mid(ngz, 1, 1) + "　" + Mid(yueganzis, 1, 1) + "　" + Mid(rgz, 1, 1) + "　" + Mid(sgz, 1, 1) + "　" + Mid(kettr, 1, 1) + "" + xunk + "　" + "<br><b>　　　</b>" + Mid(ngz, 2, 1) + "<b>　</b>" + Mid(yueganzis, 2, 1) + "<b>　</b>" + Mid(rgz, 2, 1) + "<b>　</b>" + Mid(sgz, 2, 1) + "<b>　</b>" + Mid(kettr, 2, 1)+'</sapn>';   
    nlyear = "<b>农历：</b>" + nlstr + "<b>日</b>" + t + "<b>时</b>" + f + "<b>分</b>" + "　<b>天马:</b>" + tmm + "　" + kmo;
    pan[1] = t_str + "<br>" + nlyear + "<br>" + t_gstr + "<br>";
    //判断转排暗干还是飞排暗干============================================================
    //Dim pag
    var py1, py2, py3, py4, py5;
    //判断天地干是否相同
    if (tygs[1] == dgs[1] || ags[1] == dgs[1] || ags[1] == tygs[1] || zag[1] == dgs[1] || zag[1] == tygs[1]) {
        py1 = 2;
    } else {
        py1 = 0;
    }
    //判断直使落宫的干与时干是否相同 
    //判断直使落宫
    if (sg == "甲") {
        sg = sgyd;
    }
    //if zfstr="禽" then zsgsc=5
    if (dgs[zsgsc] == sg && tygs[1] == dgs[1]) {
        py2 = 1;
    } else {
        py2 = 0;
    }
    //判断直使落宫的干与旬首是否相同
    if (dgs[zsgsc] == Right(xshou, 1) && tygs[1] == dgs[1]) {
        py3 = 1;
    } else {
        py3 = 0;
    }
    //判断直符是否落2宫
    if (tsgs[6] == "符" && py2 == 1 || py3 == 1) {
        py4 = 1;
    } else {
        py4 = 0;
    }
    py5 = py1 + py2 + py3 + py4;
    //显示============================================
    //document.write(ystr+" "+ygz+" "+dstr+" "+sgz+" "+ kgz+"  "+justr)
    //显示============================================
    //document.write(ystr+" "+ygz+" "+dstr+" "+sgz+" "+ kgz+"  "+justr)
    //显示============================================
    //document.write(ystr+" "+ygz+" "+dstr+" "+sgz+" "+ kgz+"  "+justr)
    var yansee;
    yansee = "<br><div style='border:1px,silver,solid;width:310px,height:14px'>　　　<span style='background-color:#FF0000'>刑</span><span style='background-color: #6699FF'>冲</span><span style='background-color: #FF00FF'>破</span><span style='background-color: #C0C0C0'>害</span><span style='background-color:#CCFFCC'>鬼</span><span style='background-color: #ffff00'>墓</span><span style='background-color: #996633'>败</span><span style='background-color: #33CC33'>空○</span><span style='background-color: #00FFFF'>迫</span>　<font color='#637B9C'>白云奇门</font></div>";

    //数据初始化======================================================
    var tygsa = createMultiDimArray('8'),
    dgsa = createMultiDimArray('8'),
    ztya = createMultiDimArray('8');
    for (i = 1; i <= 8; i++) {
        tygsa[i] = tygs[i];
        ztya[i] = zty[i];
    }
    dgsa[1] = dgs[1];
    dgsa[2] = dgs[8];
    dgsa[3] = dgs[3];
    dgsa[4] = dgs[4];
    dgsa[5] = dgs[9];
    dgsa[6] = dgs[2];
    dgsa[7] = dgs[7];
    dgsa[8] = dgs[6];
    dgsa[9] = dgs[5];
    //================================================================
    var pmengsa = createMultiDimArray('8');
    for (i = 1; i <= 8; i++) {
        pmengsa[i] = kpmengs[i];
        pmengs[i] = mkz(kpmengs[i], i);
    }
    for (i = 1; i <= 9; i++) {
        //tygsa(i)=tygs(i)
        //tygsb(i)=tygs(i)
        //tygsc(i)=tygs(i)
        //tygsd(i)=tygs(i)
        //tygse(i)=tygs(i)
        //刑=============================
        tygs[i] = jxkza(tygs[i], i);
        dgs[i] = jxkza2(dgs[i], i);
        zty[i] = jxkza(zty[i], i);
        //冲============================
        tygs[i] = chong(tygs[i], i);
        dgs[i] = chong2(dgs[i], i);
        zty[i] = chong(zty[i], i);
        //破============================
        tygs[i] = po(tygs[i], i);
        dgs[i] = po2(dgs[i], i);
        zty[i] = po(zty[i], i);
        //害============================
        tygs[i] = hai(tygs[i], i);
        dgs[i] = hai2(dgs[i], i);
        zty[i] = hai(zty[i], i);
        //鬼============================
        tygs[i] = guis(tygs[i], i);
        dgs[i] = guis2(dgs[i], i);
        zty[i] = guis(zty[i], i);
        //墓============================
        tygs[i] = mus(tygs[i], i);
        dgs[i] = mus2(dgs[i], i);
        zty[i] = mus(zty[i], i);
        tsgs[i] = mus(dtsgs[i], i);
        //败============================
        tygs[i] = bai(tygs[i], i);
        dgs[i] = bai2(dgs[i], i);
        zty[i] = bai(zty[i], i);
    }

    if (py5 < 2) {

        for (q = 1; q <= 8; q++) {
            if (zag[q] == dgsa[6]) {
                dty[q] = dgsa[9];
            } else if (zag[q] == dgsa[9]) { //#808080
                dty[q] = dgsa[6];
            } else {
                dty[q] = "　";
            }
        }

        pan[2] = "<b>直符：</b>" + "天" + zfstr + "  " + "<b>直使：</b>" + zsstr + "门  " + "<b>旬首：</b>" + xshou + "  " + "<br><br>" + "<table border='0' width='96%' id='table3' cellspacing='0' cellpadding='0' bordercolor='#333333' ><tr><td align='left' width='47' rowspan='2'>" + "<p align='center'>" + ma[3] + "</td><td align='center' width='70'>" + tp[6] + "　" + dihu[6] + "</td>" 
        + "<td align='center' width='70'><font>" + tp[7] + tm[1] + dihu[7] + "</td><td align='center' width='70'>" + tp[8] + "　" + dihu[8] + "</td>"
        + "<td align='right' width='47' rowspan='2'><p align='center'>" + ma[4] + "</td></tr><tr>" 
        + "<td align='center' width='70'>" + kkk[4] + "</td><td align='center' width='70'>　" + zag[5] + dty[5] + " " + kkk[5] + "</td><td align='center' width='70'>" + kkk[6] + "</td></tr><tr>" 
        + "<td align='left' width='47'>" + tp[5] + tm[6] + "<br>" + zag[4] + dty[4] + "<br>" + dihu[5] + kkk[4] + "</td>" 
        + "<td align='left' width='70' style='border-left:1px solid #808080; border-top:1px solid #808080; padding:3px; '>" + tsgs[4] + "　" + "　　" + "<br>" + tygs[4] + zty[4] + "　" + xings[4] + "<br>" + dgs[4] + "　　" + pmengs[4] + "</td>" 
        + "<td align='left' width='70' style='border-left:1px solid #808080; border-right:1px solid #808080; border-top:1px solid #808080; padding:3px;'>" + tsgs[5] + "　" + "　　" + "<br>" + tygs[5] + zty[5] + "　" + xings[5] + "<br>" + dgs[9] + "　　" + pmengs[5] + "</td>" 
        + "<td align='left' width='70' style='border-right:1px solid #808080; border-top:1px solid #808080; padding:3px; '>" + tsgs[6] + "　" + "　　" + "<br>" + tygs[6] + zty[6] + "　" + xings[6] + "<br>" + dgs[2] + dgs[5] + "　" + pmengs[6] + "</td>" 
        + "<td align='right'>" + tm[2] + tp[9] + "<br>" + dty[6] + zag[6] + "<br>" + kkk[7] + dihu[9] + "</td></tr><tr>" 
        + "<td align='left' width='47'>" + tp[4] + "<br>" + zag[3] + dty[3] + "<br>" + dihu[4] + kkk[3] + "</td>" 
        + "<td align='left' width='70' style='border-left:1px solid #808080; border-top:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + tsgs[3] + "　" + "　　" + "<br>" + tygs[3] + zty[3] + "　" + xings[3] + "<br>" + dgs[3] + "　　" + pmengs[3] + "</td>" 
        + "<td align='left' width='70' style='border: 1px solid #808080; padding-left:3px'><br><br> </td>" 
        + "<td align='left' width='70' style='border-right:1px solid #808080; border-top:1px solid #808080; border-bottom:1px solid #808080; padding:3px; '>" + tsgs[7] + "　" + "　　" + "<br>" + tygs[7] + zty[7] + "　" + xings[7] + "<br>" + dgs[7] + "　　" + pmengs[7] + "</td>" 
        + "<td align='right'>" + tp[10] + "<br>" + dty[7] + zag[7] + "<br>" + kkk[7] + dihu[10] + "</td></tr><tr>" 
        + "<td align='left' width='47'>" + tp[3] + tm[5] + "<br>" + zag[2] + dty[2] + "<br>" + dihu[3] + kkk[3] + "</td>" 
        + "<td align='left' width='70' style='border-left:1px solid #808080; border-bottom:1px solid #808080; padding:3px; '>" + tsgs[2] + "　" + "　　" + "<br>" + tygs[2] + zty[2] + "　" + xings[2] + "<br>" + dgs[8] + "　　" + pmengs[2] + "</td>" 
        + "<td align='left' width='70' style='border-left:1px solid #808080; border-right:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + tsgs[1] + "　" + "　　" + "<br>" + tygs[1] + zty[1] + "　" + xings[1] + "<br>" + dgs[1] + "　　" + pmengs[1] + "</td>" 
        + "<td align='left' width='70' style='border-right:1px solid #808080; border-bottom:1px solid #808080; padding:3px; '>" + tsgs[8] + "　" + "　　" + "<br>" + tygs[8] + zty[8] + "　" + xings[8] + "<br>" + dgs[6] + "　　" + pmengs[8] + "</td>" 
        + "<td align='right'>" + tm[3] + tp[11] + "<br>" + dty[8] + zag[8] + "<br>" + kkk[8] + dihu[11] + "</td></tr><tr>" 
        + "<td align='left' width='47' rowspan='2'><p align='center'>" + ma[1] + "</td><td align='center' width='70'>" + kkk[2] + "</td>" 
        + "<td align='center' width='70'>　" + zag[1] + dty[1] + " " + kkk[1] + "</td>" 
        + "<td align='center' width='70'>" + kkk[8] + "</td>" 
        + "<td align='right' rowspan='2'><p align='center'>" + ma[2] + "</td></tr><tr>" 
        + "<td align='center' width='70'>" + tp[2] + "　" + dihu[2] + "</td>" 
        + "<td align='center' width='70'>" + tp[1] + tm[4] + dihu[1] + "</td>" 
        + "<td align='center' width='70'>" + tp[12] + "　" + dihu[12] + "</td></tr></table>" + yansee;

    } else {
        //sgcxs
        for (q = 1; q <= 8; q++) {
            dty[q] = "　";
        }
        pan[2] = "<b>直符：</b>" + "天" + zfstr + "  " + "<b>直使：</b>" + zsstr + "门  " + "<b>旬首：</b>" + xshou + "  " + "<br><br>" + "<table border='0' width='96%' id='table3' cellspacing='0' cellpadding='0' bordercolor='#333333' ><tr><td align='left' width='47' rowspan='2'>" + "<p align='center'>" + ma[3] + "</td><td align='center' width='70'>" + tp[6] + "　" + dihu[6] + "</td>" + "<td align='center' width='70'><font>" + tp[7] + tm[1] + dihu[7] + "</td><td align='center' width='70'>" + tp[8] + "　" + dihu[8] + "</td>" + "<td align='right' width='47' rowspan='2'><p align='center'>" + ma[4] + "</td></tr><tr>" + "<td align='center' width='70'>" + kkk[4] + "</td><td align='center' width='70'>" + ags[9] + dty[5] + " " + kkk[5] + "</td><td align='center' width='70'>" + kkk[6] + "</td></tr><tr>" + "<td align='left' width='47'>" + tp[5] + tm[6] + "<br>" + ags[4] + dty[4] + "<br>" + dihu[5] + kkk[4] + "</td>" + "<td align='left' width='70' style='border-left:1px solid #808080; border-top:1px solid #808080; padding:3px; '>" + tsgs[4] + "　" + "　　" + "<br>" + tygs[4] + zty[4] + "　" + xings[4] + "<br>" + dgs[4] + "　　" + pmengs[4] + "</td>" + "<td align='left' width='70' style='border-left:1px solid #808080; border-right:1px solid #808080; border-top:1px solid #808080; padding:3px;'>" + tsgs[5] + "　" + "　　" + "<br>" + tygs[5] + zty[5] + "　" + xings[5] + "<br>" + dgs[9] + "　　" + pmengs[5] + "</td>" + "<td align='left' width='70' style='border-right:1px solid #808080; border-top:1px solid #808080; padding:3px; '>" + tsgs[6] + "　" + "　　" + "<br>" + tygs[6] + zty[6] + "　" + xings[6] + "<br>" + dgs[2] + dgs[5] + "　" + pmengs[6] + "</td>" + "<td align='right'>" + tm[2] + tp[9] + "<br>" + dty[6] + ags[2] + "<br>" + kkk[7] + dihu[9] + "</td></tr><tr>" + "<td align='left' width='47'>" + tp[4] + "<br>" + ags[3] + dty[3] + "<br>" + dihu[4] + kkk[3] + "</td>" + "<td align='left' width='70' style='border-left:1px solid #808080; border-top:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + tsgs[3] + "　" + "　　" + "<br>" + tygs[3] + zty[3] + "　" + xings[3] + "<br>" + dgs[3] + "　　" + pmengs[3] + "</td>" + "<td align='left' width='70' style='border: 1px solid #808080; padding-left:3px'><br><br>" + ags[5] + "</td>" + "<td align='left' width='70' style='border-right:1px solid #808080; border-top:1px solid #808080; border-bottom:1px solid #808080; padding:3px; '>" + tsgs[7] + "　" + "　　" + "<br>" + tygs[7] + zty[7] + "　" + xings[7] + "<br>" + dgs[7] + "　　" + pmengs[7] + "</td>" + "<td align='right'>" + tp[10] + "<br>" + dty[7] + ags[7] + "<br>" + kkk[7] + dihu[10] + "</td></tr><tr>" + "<td align='left' width='47'>" + tp[3] + tm[5] + "<br>" + ags[8] + dty[2] + "<br>" + dihu[3] + kkk[3] + "</td>" + "<td align='left' width='70' style='border-left:1px solid #808080; border-bottom:1px solid #808080; padding:3px; '>" + tsgs[2] + "　" + "　　" + "<br>" + tygs[2] + zty[2] + "　" + xings[2] + "<br>" + dgs[8] + "　　" + pmengs[2] + "</td>" + "<td align='left' width='70' style='border-left:1px solid #808080; border-right:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + tsgs[1] + "　" + "　　" + "<br>" + tygs[1] + zty[1] + "　" + xings[1] + "<br>" + dgs[1] + "　　" + pmengs[1] + "</td>" + "<td align='left' width='70' style='border-right:1px solid #808080; border-bottom:1px solid #808080; padding:3px; '>" + tsgs[8] + "　" + "　　" + "<br>" + tygs[8] + zty[8] + "　" + xings[8] + "<br>" + dgs[6] + "　　" + pmengs[8] + "</td>" + "<td align='right'>" + tm[3] + tp[11] + "<br>" + dty[8] + ags[6] + "<br>" + kkk[8] + dihu[11] + "</td></tr><tr>" + "<td align='left' width='47' rowspan='2'><p align='center'>" + ma[1] + "</td><td align='center' width='70'>" + kkk[2] + "</td>" + "<td align='center' width='70'>" + ags[1] + dty[1] + " " + kkk[1] + "</td>" + "<td align='center' width='70'>" + kkk[8] + "</td>" + "<td align='right' rowspan='2'><p align='center'>" + ma[2] + "</td></tr><tr>" + "<td align='center' width='70'>" + tp[2] + "　" + dihu[2] + "</td>" + "<td align='center' width='70'>" + tp[1] + tm[4] + dihu[1] + "</td>" + "<td align='center' width='70'>" + tp[12] + "　" + dihu[12] + "</td></tr></table>" + yansee;

    }

    //确定转宫===========================================================
    if (zhuan == 1) {
        var zfa = createMultiDimArray('8'),
        afa = createMultiDimArray('8'),
        dfa = createMultiDimArray('8'),
        wfa = createMultiDimArray('8'),
        s,
        pai = createMultiDimArray('8'),
        shu;
        var pm = createMultiDimArray('8'),
        ty = createMultiDimArray('8'),
        dg = createMultiDimArray('9'),
        zt = createMultiDimArray('8');
        for (s = 1; s <= 7; s++) {
            for (i = 1; i <= 8; i++) {
                shu = i + s;
                if (shu > 8) {
                    shu = i + 1 - 9 + s;
                }
                pm[i] = mkz(pmengsa[i], shu);
                //刑=============================
                ty[i] = jxkza(tygsa[i], shu);
                zt[i] = jxkza(ztya[i], shu);
                dg[9] = jxkza(dgsa[9], shu);
                dg[i] = jxkza(dgsa[i], shu);
                //冲============================
                ty[i] = chong(ty[i], shu);
                zt[i] = chong(zt[i], shu);
                dg[i] = chong(dg[i], shu);
                dg[9] = chong(dg[9], shu);
                //破============================
                ty[i] = po(ty[i], shu);
                zt[i] = po(zt[i], shu);
                dg[i] = po(dg[i], shu);
                dg[9] = po(dg[9], shu);
                //害============================
                ty[i] = hai(ty[i], shu);
                zt[i] = hai(zt[i], shu);
                dg[i] = hai(dg[i], shu);
                dg[9] = hai(dg[9], shu);
                //鬼============================
                ty[i] = guis(ty[i], shu);
                zt[i] = guis(zt[i], shu);
                dg[i] = guis(dg[i], shu);
                dg[9] = guis(dg[9], shu);
                //墓============================
                ty[i] = mus(ty[i], shu);
                zt[i] = mus(zt[i], shu);
                dg[i] = mus(dg[i], shu);
                dg[9] = mus(dg[9], shu);
                tsgs[i] = mus(dtsgs[i], shu);
                //败============================
                ty[i] = bai(ty[i], shu);
                zt[i] = bai(zt[i], shu);
                dg[i] = bai(dg[i], shu);
                dg[9] = bai(dg[9], shu);

                zfa[1] = tsgs[1] + "<br>" + ty[1] + zt[1] + "　" + xings[1] + "<br>" + dg[1] + "　　" + pm[1];
                zfa[2] = tsgs[2] + "<br>" + ty[2] + zt[2] + "　" + xings[2] + "<br>" + dg[2] + "　　" + pm[2];
                zfa[3] = tsgs[3] + "<br>" + ty[3] + zt[3] + "　" + xings[3] + "<br>" + dg[3] + "　　" + pm[3];
                zfa[4] = tsgs[4] + "<br>" + ty[4] + zt[4] + "　" + xings[4] + "<br>" + dg[4] + "　　" + pm[4];
                zfa[5] = tsgs[5] + "<br>" + ty[5] + zt[5] + "　" + xings[5] + "<br>" + dg[5] + "　　" + pm[5];
                zfa[6] = tsgs[6] + "<br>" + ty[6] + zt[6] + "　" + xings[6] + "<br>" + dg[6] + dg[9] + "　" + pm[6];
                zfa[7] = tsgs[7] + "<br>" + ty[7] + zt[7] + "　" + xings[7] + "<br>" + dg[7] + "　　" + pm[7];
                zfa[8] = tsgs[8] + "<br>" + ty[8] + zt[8] + "　" + xings[8] + "<br>" + dg[8] + "　　" + pm[8];
                if (py5 < 2) {
                    afa[1] = zag[1] + dty[1];
                    afa[2] = zag[2] + dty[2];
                    afa[3] = zag[3] + dty[3];
                    afa[4] = zag[4] + dty[4];
                    afa[5] = zag[5] + dty[5];
                    afa[6] = dty[6] + zag[6];
                    afa[7] = dty[7] + zag[7];
                    afa[8] = dty[8] + zag[8];
                } else {
                    afa[1] = ags[1] + dty[1];
                    afa[2] = ags[8] + dty[2];
                    afa[3] = ags[3] + dty[3];
                    afa[4] = ags[4] + dty[4];
                    afa[5] = ags[9] + dty[5];
                    afa[6] = dty[6] + ags[2];
                    afa[7] = dty[7] + ags[7];
                    afa[8] = dty[8] + ags[6];
                }
                wfa[shu] = afa[i];
                dfa[shu] = zfa[i];
            }
            pai[s] = "<br>【顺转" + s + "宫】" + "</br>" + "<table width='97%' border='0'  id='table1' cellspacing='0' cellpadding='0' bordercolor='#333333'><tr>" + "<td align='left' width='44' rowspan='2' colspan='2'>" + "<p align='center'>" + ma[3] + "</td><td align='center' width='70' >" + "</td><td align='center' width='70'>" + wfa[5] + "</td>" + "<td align='center' width='70' ></td><td align='center' width='70' rowspan='2' colspan='2'>" + "<p align='center'>" + ma[4] + "</td></tr><tr>" + "<td align='center' width='70'>" + kkk[4] + "</td>" + "<td align='center' width='70'>" + kkk[5] + "</td><td align='center' width='70'>" + kkk[6] + "</td></tr><tr>" + "<td align='center' width='22' >" + wfa[4] + "</td><td align='left' width='24'>" + kkk[4] + "</td>" + "<td width='70' style='border-left:1px solid #808080; border-top:1px solid #808080; padding:3px;'>" + dfa[4] + "</td>" + "<td width='70' style='border-left:1px solid #808080; border-right:1px solid #808080; border-top:1px solid #808080; padding:3px;'>" + dfa[5] + "</td>" + "<td width='70' style='border-right:1px solid #808080; border-top:1px solid #808080; padding:3px;'>" + dfa[6] + "</td>" + "<td align='center'  width='36'>" + kkk[7] + "</td>" + "<td align='center' width='24'>" + wfa[6] + "</td></tr><tr><td align='center' width='22'>" + wfa[3] + "</td>" + "<td align='left' width='24'>" + kkk[3] + "</td>" + "<td width='70' style='border-left:1px solid #808080; border-top:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + dfa[3] + "</td>" + "<td width='70' style='border: 1px solid #808080; padding-left:3px'><br><br></td>" + "<td width='70' style='border-right:1px solid #808080; border-top:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + dfa[7] + "</td>" + "<td align='center'  width='36'>" + kkk[7] + "</td><td align='center' width='24'>" + wfa[7] + "</td></tr><tr><td align='center' width='22'>" + wfa[2] + "</td>" + "<td align='left' width='24' >" + kkk[3] + "</td>" + "<td width='70' style='border-left:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + dfa[2] + "</td>" + "<td width='70' style='border-left:1px solid #808080; border-right:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + dfa[1] + "</td>" + "<td width='70' style='border-right:1px solid #808080; border-bottom:1px solid #808080; padding:3px;'>" + dfa[8] + "</td>" + "<td align='center'  width='36'>" + kkk[8] + "</td>" + "<td align='center' width='24'>" + wfa[8] + "</td></tr><tr>" + "<td align='left' width='44' rowspan='2' colspan='2'><p align='center'>" + ma[1] + "</td><td align='center' width='70'>" + kkk[2] + "</td>" + "<td align='center' width='70'>" + kkk[1] + "</td>" + "<td align='center' width='70'>" + kkk[8] + "</td><td align='right' rowspan='2' colspan='2'>" + "<p align='center'>" + ma[2] + "</td></tr><tr><td align='center' width='70' ></td>" + "<td align='center' width='70'>" + wfa[1] + "</td><td align='center' width='70' ></td></tr></table><br>";

        }
        var zhuanstr;
        zhuanstr = pai[1] + pai[2] + pai[3] + pai[4] + pai[5] + pai[6] + pai[7];
    } else {
        zhuanstr = "";
    }

    //显示=======================================================
    bzstr = "干支：" + ngz + "年." + yueganzis + "月." + rgz + "日." + sgz + "时." + kettr + kmo + "　　" + yjstr + "<br>" + nlstr + xunk + justr + "<br>" + zfstr + zsstr + jumoxing + "<br>";
    //显示===========================================================
    HTMLview1.innerHTML = "<div style='padding:5px;width:307px;font-size:14px;margin:0 auto;'>" + pan[1] + pan[2] + zhuanstr + "<br></div>";
    return savethefunction_rvar;
}

window.addEventListener('load',function() {
    Form7.style.display = 'block';
    NSB.addProperties(TitleBar7);
    NSB.addProperties(Label21);
    NSB.addProperties(Label22);
    NSB.addProperties(Label23);
    delete ComboBox12.childNodes[0];
    NSB.addProperties(ComboBox12);
    delete ComboBox13.childNodes[0];
    NSB.addProperties(ComboBox13);
    delete ComboBox14.childNodes[0];
    NSB.addProperties(ComboBox14);
    NSB.addProperties(Button6);
    NSB.addProperties(Button7);
    delete ComboBox15.childNodes[0];
    NSB.addProperties(ComboBox15);
    NSB.addProperties(Label24);
    NSB.addProperties(qd);
    Form7.style.display = 'none';
},false);
NSB.addProperties(Form7);

TitleBar7.onclick = function(choice) {
    Form7.style.webkitTransitionDuration = "1000ms";
    Form7.style.webkitTransform = "translateX(-" + SysInfo(0) + "px)";
    if (choice == "返回") {
        setTimeout(form1show, 500);
    }
    return savethefunction_rvar;
}

for (i = 1; i <= 136; i++) {
    ComboBox12.children[0].options[i] = new Option(i + 1924, i + 1924);
}
ComboBox12.children[0].options[0] = new Option(Year(CDATE(new Date())), Year(CDATE(new Date())));

for (i = 0; i <= 359; i++) {
    ComboBox13.children[0].options[i] = new Option(i + 0, i + 0);
}
ComboBox13.children[0].options[0] = new Option(0, 0);
//排列局============================================================
ComboBox14.children[0].options[0] = new Option("道家", "道家");
ComboBox14.children[0].options[1] = new Option("阳1", "阳1");
ComboBox14.children[0].options[2] = new Option("阳2", "阳2");
ComboBox14.children[0].options[3] = new Option("阳3", "阳3");
ComboBox14.children[0].options[4] = new Option("阳4", "阳4");
ComboBox14.children[0].options[5] = new Option("阳5", "阳5");
ComboBox14.children[0].options[6] = new Option("阳6", "阳6");
ComboBox14.children[0].options[7] = new Option("阳7", "阳7");
ComboBox14.children[0].options[8] = new Option("阳8", "阳8");
ComboBox14.children[0].options[9] = new Option("阳9", "阳9");
ComboBox14.children[0].options[10] = new Option("阴1", "阴1");
ComboBox14.children[0].options[11] = new Option("阴2", "阴2");
ComboBox14.children[0].options[12] = new Option("阴3", "阴3");
ComboBox14.children[0].options[13] = new Option("阴4", "阴4");
ComboBox14.children[0].options[14] = new Option("阴5", "阴5");
ComboBox14.children[0].options[15] = new Option("阴6", "阴6");
ComboBox14.children[0].options[16] = new Option("阴7", "阴7");
ComboBox14.children[0].options[17] = new Option("阴8", "阴8");
ComboBox14.children[0].options[18] = new Option("阴9", "阴9");

Button6.onclick = function() {
    // if (localStorage.n1b2 != undefined) {
        qmsx(1);
    // } else {
    //     alertWin("白云奇门", "<div style='padding-top:70px;font-size:14px;'>软件未注册，请退出此窗口，点击确认注册</div>", 300, 200);
    // }

    setTimeout(form5show, 100);
    return savethefunction_rvar;
}

for (i = 1; i <= 59; i++) {
    ComboBox15.children[0].options[0] = new Option("甲子", "甲子");
    ComboBox15.children[0].options[i] = new Option(Mid(liushijiazi, 2 * i - 1, 2), Mid(liushijiazi, 2 * i - 1, 2));
}
window.addEventListener('load',function() {
    Form8.style.display = 'block';
    NSB.addProperties(TitleBar9);
    if (false) {
        mi2_ref = new iScroll('mi2_scroller', {
            onBeforeScrollStart: function(e) {},
            bounce: true,
            zoom: false
        });
        mi2.height = (0 == 0) ? 10 : 0;
    }
    NSB.addProperties(mi2, mi2_scroller);
    NSB.addProperties(Button9);
    Form8.style.display = 'none';
},false);
NSB.addProperties(Form8);

TitleBar9.onclick = function(choice) {
    if (choice == "返回") {
        boc();
        //Form3.style.display="none"
        //Form2.style.display="none"
        nsbDOMAttr(Form5, 'style.display', "block");
        //Form4.style.display="none"
        //Form6.style.display="none"
        //Form7.style.display="none"
        nsbDOMAttr(Form8, 'style.display', "none");
        Form8.style.webkitTransform = "translateX(0px)";
    }

    return savethefunction_rvar;
}

Button9.onclick = function() {
    var a, b, c, d;
    a = mi2.getValue(1);
    b = mi2.getValue(2);
    c = mi2.getValue(3);
    d = dateadd("s", 0, new Date());
    if (a == "" || b == "" || c == "") {
        NSB.MsgBox("数据不全! ", 0, " ");
        mi2.refresh();
    } else {
        add(a, b, c, d);
        //NSB.MsgBox("添加成功! " & choice,0," ")
        setTimeout(form6show, 100);
        im1.deleteItem("all");
        show();
    }
    return savethefunction_rvar;
}

function rizisba(syear, smonth, sday, stime) {
    //mind5 日干支计算
    //var nx = [22, 27, 32, 37, 43, 48, 53, 58, 4, 9, 14, 19, 25, 30, 35, 40, 46, 51, 56, 1, 7, 12, 17, 22, 28, 33, 38, 43, 49, 54, 59, 4, 10, 15, 20, 25, 31, 36, 41, 46, 52, 57, 2, 7, 13, 18, 23, 28, 34, 39, 44, 49, 55, 60, 5, 10, 16, 21, 26, 31, 37, 42, 47, 52, 58, 3, 8, 13, 19, 24, 29, 34, 40, 45, 50, 55, 1, 6, 11, 16, 22, 27, 32, 37, 43, 48, 53, 58, 4, 9, 14, 19, 25, 30, 35, 40];
    var nx = [22, 27, 32, 37, 43, 48, 53, 58, 4, 9, 14, 19, 25, 30, 35, 40, 46, 51, 56, 1, 7, 12, 17, 22, 28, 33, 38, 43, 49, 54, 59, 4, 10, 15, 20, 25, 31, 36, 41, 46, 52, 57, 2, 7, 13, 18, 23, 28, 34, 39, 44, 49, 55, 60, 5, 10, 16, 21, 26, 31, 37, 42, 47, 52, 58, 3, 8, 13, 19, 24, 29, 34, 40, 45, 50, 55, 1, 6, 11, 16, 22, 27, 32, 37, 43, 48, 53, 58, 4, 9, 14, 19, 25, 30, 35, 40, 46, 51, 56, 1, 7, 12, 17, 22, 28, 33, 38, 43, 49, 54, 59, 4, 10, 15, 20, 25, 31, 36, 41, 46, 52, 57, 2, 7, 13, 18, 23, 28, 34, 39, 44, 49, 55, 60, 5, 10, 16, 21, 26, 31, 37, 42, 47, 52, 58, 3, 8, 13, 19, 24, 29, 34, 40, 45, 50, 55, 1, 6, 11, 16, 22, 27, 32, 37, 43, 48, 53, 58, 4, 9, 14, 19, 25, 30, 35, 40];
    var rss, rp, rizi, rizi4, rizix, rizisa;
    rss = nx[syear - 1925];
    //alert(nx.length);
    //
    if (cint(syear) % 4 == 0 && cint(syear) % 100 != 0 || cint(syear) % 400 == 0) {
        rp = 0
        //计算闰年日数－－－－－－－－－－－－－－－－－－－－
        if (rp == 0 && rss + 1 <= 30) {
            rizix = rss + 31;
            rizi4 = rizix
        };
        if (rp == 0 && rss + 1 > 30) {
            rizix = rss + 1 - 30;
            rizi4 = rizix
        };
        if (rp == 0 && smonth == 2 && rss + 1 <= 30) rizi = rss + 1 + 30;
        if (rp == 0 && smonth == 2 && rss + 1 > 30) rizi = rss + 1 - 30;
        if (rp == 0 && smonth == 4 && rss + 1 <= 30) rizi = rss + 1 + 30;
        if (rp == 0 && smonth == 4 && rss + 1 > 30) rizi = rss + 1 - 30;
        if (rp == 0 && smonth == 1 || rp == 0 && smonth == 3) rizi = rss;
        if (rp == 0 && smonth == 5) rizi = rss + 1;
        if (rp == 0 && smonth == 5 && syear == 1956) rizi = rss + 1;
        if (rp == 0 && smonth == 7) rizi = rss + 2;
        if (rp == 0 && smonth == 9) rizi = rss + 4;
        if (rp == 0 && smonth == 11) rizi = rss + 5;
        if (rp == 0 && smonth == 6) rizi = rizi4 + 1;
        if (rp == 0 && smonth == 8) rizi = rizi4 + 2;
        if (rp == 0 && smonth == 10) rizi = rizi4 + 3;
        if (rp == 0 && smonth == 12) rizi = rizi4 + 4;
    } else {
        rp = 1;

        //计算平年日数------------------------------------
        if (rp == 1 && rss <= 30) {
            rizix = rss + 30;
            rizi4 = rizix
        };
        if (rp == 1 && rss > 30) {
            rizix = rss - 30;
            rizi4 = rizix
        };
        if (rp == 1 && smonth == 3 && rss - 1 <= 60) rizi = rss - 1;
        if (rp == 1 && smonth == 3 && rss - 1 > 60) rizi = 60;
        if (rp == 1 && smonth == 4 && rss <= 30) rizi = rss + 30;
        if (rp == 1 && smonth == 4 && rss > 30) rizi = rss - 30;
        if (rp == 1 && smonth == 1 || smonth == 5) rizi = rss;
        if (rp == 1 && smonth == 7) rizi = rss + 1;
        if (rp == 1 && smonth == 9) rizi = rss + 3;
        if (rp == 1 && smonth == 11) rizi = rss + 4;
        if (rp == 1 && smonth == 8) rizi = rizi4 + 2;
        if (rp == 1 && smonth == 10) rizi = rizi4 + 3;
        if (rp == 1 && smonth == 12) rizi = rizi4 + 4;
        if (rp == 1 && smonth == 6) rizi = rizi4 + 1;
        if (rp == 1 && smonth == 2) rizi = rizi4 + 1;
    }
    //--------------------------------------------------------
    rizisa = rizi + cint(sday) - 1;
    if (rizisa <= 60) rizis = rizisa
    else rizis = rizisa - 60;
    if (cint(stime) == 23) rizis++ //过２３点即为第２日子时
    else rizis = rizis;
    return rizis;
}
//判断地支藏干－－－－－－－－－－－－－－－－－－－－－－－
function dzcg(dz) {
    switch (dz) {
    case "子":
        savethefunction_rvar = "癸　　";
        break;
    case "丑":
        savethefunction_rvar = "癸辛己";
        break;
    case "寅":
        savethefunction_rvar = "甲丙戊";
        break;
    case "卯":
        savethefunction_rvar = "乙　　";
        break;
    case "辰":
        savethefunction_rvar = "乙戊癸";
        break;
    case "巳":
        savethefunction_rvar = "丙庚戊";
        break;
    case "午":
        savethefunction_rvar = "丁己　";
        break;
    case "未":
        savethefunction_rvar = "乙己丁";
        break;
    case "申":
        savethefunction_rvar = "庚壬戊";
        break;
    case "酉":
        savethefunction_rvar = "辛　　";
        break;
    case "戌":
        savethefunction_rvar = "辛丁戊";
        break;
    case "亥":
        savethefunction_rvar = "壬甲　";
    }
    return savethefunction_rvar;
}

function yy(sw) {
    if (((sw * 1) % (2 * 1)) == 0) {
        savethefunction_rvar = 0;
    } else {
        savethefunction_rvar = 1;
    }
    return savethefunction_rvar;
}

function wxc(ssss) {
    if (ssss == 1 || ssss == 12) {
        savethefunction_rvar = 1;
    }
    if (ssss == 2 || ssss == 5 || ssss == 8 || ssss == 11) {
        savethefunction_rvar = 4;
    }
    if (ssss == 3 || ssss == 4) {
        savethefunction_rvar = 2;
    }
    if (ssss == 6 || ssss == 7) {
        savethefunction_rvar = 3;
    }
    if (ssss == 9 || ssss == 10) {
        savethefunction_rvar = 5;
    }
    return savethefunction_rvar;
}
function gwxc(gsss) {
    if (gsss == 9 || gsss == 10) {
        savethefunction_rvar = 1;
    }
    if (gsss == 5 || gsss == 6) {
        savethefunction_rvar = 4;
    }
    if (gsss == 1 || gsss == 2) {
        savethefunction_rvar = 2;
    }
    if (gsss == 3 || gsss == 4) {
        savethefunction_rvar = 3;
    }
    if (gsss == 7 || gsss == 8) {
        savethefunction_rvar = 5;
    }
    return savethefunction_rvar;
}

//判断十神----------------------------------------------------------------------------------------------------
//twx 其他干支五行数，rgwx为日干五行数，twyy为其他干支阴阳，rgyy为日干阴阳
//判断劫比＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
function shishen(twx, rgwx, twyy, rgyy) {
    if (twx == rgwx) {
        if (twyy == rgyy) {
            savethefunction_rvar = "比肩";
        } else {
            savethefunction_rvar = "劫财";
        }
    }
    //判断印袅＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    if (twx - rgwx == -1 || twx - rgwx == 4) {
        if (twyy == rgyy) {
            savethefunction_rvar = "袅神";
        } else {
            savethefunction_rvar = "正印";
        }
    }
    //判断官杀＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    if (twx - rgwx == -2 || twx - rgwx == 3) {
        if (twyy == rgyy) {
            savethefunction_rvar = "七杀";
        } else {
            savethefunction_rvar = "正官";
        }
    }
    //判断伤食＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    if (rgwx - twx == -1 || rgwx - twx == 4) {
        if (twyy == rgyy) {
            savethefunction_rvar = "食神";
        } else {
            savethefunction_rvar = "伤官";
        }
    }
    //判断才财＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    if (rgwx - twx == -2 || rgwx - twx == 3) {
        if (twyy == rgyy) {
            savethefunction_rvar = "偏才";
        } else {
            savethefunction_rvar = "正财";
        }
    }
    return savethefunction_rvar;
}

//十二生死帝旺
function dwb(gs, dz) {
    var dwstr = createMultiDimArray('12'),
    z,
    dw;
    //dstr = "长　生淋　浴冠　带临　官帝　旺　衰　　病　　死　　库　　绝　　胎　　养　"
    var dstr = createMultiDimArray('12');
    dstr[1] = "长生";
    dstr[2] = "淋浴";
    dstr[3] = "冠带";
    dstr[4] = "临官";
    dstr[5] = "帝旺";
    dstr[6] = "衰";
    dstr[7] = "病";
    dstr[8] = "死";
    dstr[9] = "库";
    dstr[10] = "绝";
    dstr[11] = "胎";
    dstr[12] = "养";
    var i;
    if (gs == 1) {
        z = "亥子丑寅卯辰巳午未申酉戌";
    } else if (gs == 2) {
        z = "午巳辰卯寅丑子亥戌酉申未";
    } else if (gs == 3) {
        z = "寅卯辰巳午未申酉戌亥子丑";
    } else if (gs == 4) {
        z = "酉申未午巳辰卯寅丑子亥戌";
    } else if (gs == 5) {
        z = "寅卯辰巳午未申酉戌亥子丑";
    } else if (gs == 6) {
        z = "酉申未午巳辰卯寅丑子亥戌";
    } else if (gs == 7) {
        z = "巳午未申酉戌亥子丑寅卯辰";
    } else if (gs == 8) {
        z = "子亥戌酉申未午巳辰卯寅丑";
    } else if (gs == 9) {
        z = "申酉戌亥子丑寅卯辰巳午未";
    } else {
        z = "卯寅丑子亥戌酉申未午巳辰";
    }

    for (i = 1; i <= 12; i++) {
        if (dz == Mid(z, i, 1)) {
            break
        }
    }
    savethefunction_rvar = dstr[i];
    return savethefunction_rvar;
}

//纳音------------------------------------------------------------------------
function nys(gz) {
    if (gz == "甲子" || gz == "乙丑") {
        savethefunction_rvar = "海中金";
    }
    if (gz == "丙寅" || gz == "丁卯") {
        savethefunction_rvar = "炉中火";
    }
    if (gz == "戊辰" || gz == "己巳") {
        savethefunction_rvar = "大林木";
    }
    if (gz == "庚午" || gz == "辛未") {
        savethefunction_rvar = "路旁土";
    }
    if (gz == "壬申" || gz == "癸酉") {
        savethefunction_rvar = "剑峰金";
    }
    if (gz == "甲戌" || gz == "乙亥") {
        savethefunction_rvar = "山头火";
    }
    if (gz == "丙子" || gz == "丁丑") {
        savethefunction_rvar = "涧下水";
    }
    if (gz == "戊寅" || gz == "己卯") {
        savethefunction_rvar = "城头土";
    }
    if (gz == "庚辰" || gz == "辛巳") {
        savethefunction_rvar = "白腊金";
    }
    if (gz == "壬午" || gz == "癸未") {
        savethefunction_rvar = "杨柳木";
    }
    if (gz == "甲申" || gz == "乙酉") {
        savethefunction_rvar = "泉中水";
    }
    if (gz == "丙戌" || gz == "丁亥") {
        savethefunction_rvar = "房上土";
    }
    if (gz == "戊子" || gz == "己丑") {
        savethefunction_rvar = "霹雷火";
    }
    if (gz == "庚寅" || gz == "辛卯") {
        savethefunction_rvar = "松柏木";
    }
    if (gz == "壬辰" || gz == "癸巳") {
        savethefunction_rvar = "长流水";
    }
    if (gz == "甲午" || gz == "乙未") {
        savethefunction_rvar = "沙中金";
    }
    if (gz == "丙申" || gz == "丁酉") {
        savethefunction_rvar = "山下火";
    }
    if (gz == "戊戌" || gz == "己亥") {
        savethefunction_rvar = "平地木";
    }
    if (gz == "庚子" || gz == "辛丑") {
        savethefunction_rvar = "壁上土";
    }
    if (gz == "壬寅" || gz == "癸卯") {
        savethefunction_rvar = "金箔金";
    }
    if (gz == "甲辰" || gz == "乙巳") {
        savethefunction_rvar = "佛灯火";
    }
    if (gz == "丙午" || gz == "丁未") {
        savethefunction_rvar = "天河水";
    }
    if (gz == "戊申" || gz == "己酉") {
        savethefunction_rvar = "大驿土";
    }
    if (gz == "庚戌" || gz == "辛亥") {
        savethefunction_rvar = "钗钊金";
    }
    if (gz == "壬子" || gz == "癸丑") {
        savethefunction_rvar = "桑拓木";
    }
    if (gz == "甲寅" || gz == "乙卯") {
        savethefunction_rvar = "大溪水";
    }
    if (gz == "丙辰" || gz == "丁巳") {
        savethefunction_rvar = "沙中土";
    }
    if (gz == "戊午" || gz == "己未") {
        savethefunction_rvar = "天上火";
    }
    if (gz == "庚申" || gz == "辛酉") {
        savethefunction_rvar = "石榴木";
    }
    if (gz == "壬戌" || gz == "癸亥") {
        savethefunction_rvar = "大海水";
    }
    return savethefunction_rvar;
}

function xystr(shunni, sgz) {
    var gs, zs, ss, m, i, ssss;
    var zstr = createMultiDimArray('100'),
    sui = createMultiDimArray('24'),
    su;
    gs = gfs(Mid(sgz, 1, 1));
    zs = zfs(Mid(sgz, 2, 1));
    ss = (((12 + gs - zs * 1) % (12 * 1))) * 5 + gs;
    var mm = createMultiDimArray('100');
    for (i = 1; i <= 100; i++) {
        if (shunni == "顺") {
            ssss = ss + i;
        } else {
            ssss = ss - i;
        }
        if (0 + i < 10) {
            su = "0" + CStr(0 + i);
        } else {
            su = CStr(0 + i);
        }
        mm[i] = ((ssss * 1) % (60 * 1));
        if (mm[i] <= 0) {
            mm[i] = mm[i] + 60;
        }
        zstr[i] = ngz(mm[i]) + su + "岁 ";
    }
    savethefunction_rvar = zstr[0] + zstr[1] + zstr[2] + zstr[3] + zstr[4] + zstr[5] + zstr[6] + "<br>" + zstr[7] + zstr[8] + zstr[9] + zstr[10] + zstr[11] + zstr[12] + "<br>" + zstr[13] + zstr[14] + zstr[15] + zstr[16] + zstr[17] + zstr[18] + "<br>" + zstr[19] + zstr[20] + zstr[21] + zstr[22] + zstr[23] + zstr[24] + "<br>" + zstr[25] + zstr[26] + zstr[27] + zstr[28] + zstr[29] + zstr[30] + "<br>" + zstr[31] + zstr[32] + zstr[33] + zstr[34] + zstr[35] + zstr[36] + "<br>" + zstr[37] + zstr[38] + zstr[39] + zstr[40] + zstr[41] + zstr[42] + "<br>" + zstr[43] + zstr[44] + zstr[45] + zstr[46] + zstr[47] + zstr[48] + "<br>" + zstr[49] + zstr[50] + zstr[51] + zstr[52] + zstr[53] + zstr[54] + "<br>" + zstr[55] + zstr[56] + zstr[57] + zstr[58] + zstr[59] + zstr[60] + "<br>" + zstr[61] + zstr[62] + zstr[63] + zstr[64] + zstr[65] + zstr[66] + "<br>" + zstr[67] + zstr[68] + zstr[69] + zstr[70] + zstr[71] + zstr[72] + "<br>" + zstr[73] + zstr[74] + zstr[75] + zstr[76] + zstr[77] + zstr[78] + "<br>" + zstr[79] + zstr[80] + zstr[81] + zstr[82] + zstr[83] + zstr[84] + "<br>" + zstr[85] + zstr[86] + zstr[87] + zstr[88] + zstr[89] + zstr[90] + "<br>" + zstr[91] + zstr[92] + zstr[93] + zstr[94] + zstr[95] + zstr[96] + "<br>" + zstr[97] + zstr[98] + zstr[99];

    return savethefunction_rvar;
}

function ngz(nrizis) {
    switch (nrizis) {
    case 1:
        savethefunction_rvar = "甲子";
        break;
    case 2:
        savethefunction_rvar = "乙丑";
        break;
    case 3:
        savethefunction_rvar = "丙寅";
        break;
    case 4:
        savethefunction_rvar = "丁卯";
        break;
    case 5:
        savethefunction_rvar = "戊辰";
        break;
    case 6:
        savethefunction_rvar = "己巳";
        break;
    case 7:
        savethefunction_rvar = "庚午";
        break;
    case 8:
        savethefunction_rvar = "辛未";
        break;
    case 9:
        savethefunction_rvar = "壬申";
        break;
    case 10:
        savethefunction_rvar = "癸酉";
        break;
    case 11:
        savethefunction_rvar = "甲戌";
        break;
    case 12:
        savethefunction_rvar = "乙亥";
        break;
    case 13:
        savethefunction_rvar = "丙子";
        break;
    case 14:
        savethefunction_rvar = "丁丑";
        break;
    case 15:
        savethefunction_rvar = "戊寅";
        break;
    case 16:
        savethefunction_rvar = "己卯";
        break;
    case 17:
        savethefunction_rvar = "庚辰";
        break;
    case 18:
        savethefunction_rvar = "辛巳";
        break;
    case 19:
        savethefunction_rvar = "壬午";
        break;
    case 20:
        savethefunction_rvar = "癸未";
        break;
    case 21:
        savethefunction_rvar = "甲申";
        break;
    case 22:
        savethefunction_rvar = "乙酉";
        break;
    case 23:
        savethefunction_rvar = "丙戌";
        break;
    case 24:
        savethefunction_rvar = "丁亥";
        break;
    case 25:
        savethefunction_rvar = "戊子";
        break;
    case 26:
        savethefunction_rvar = "己丑";
        break;
    case 27:
        savethefunction_rvar = "庚寅";
        break;
    case 28:
        savethefunction_rvar = "辛卯";
        break;
    case 29:
        savethefunction_rvar = "壬辰";
        break;
    case 30:
        savethefunction_rvar = "癸巳";
        break;
    case 31:
        savethefunction_rvar = "甲午";
        break;
    case 32:
        savethefunction_rvar = "乙未";
        break;
    case 33:
        savethefunction_rvar = "丙申";
        break;
    case 34:
        savethefunction_rvar = "丁酉";
        break;
    case 35:
        savethefunction_rvar = "戊戌";
        break;
    case 36:
        savethefunction_rvar = "己亥";
        break;
    case 37:
        savethefunction_rvar = "庚子";
        break;
    case 38:
        savethefunction_rvar = "辛丑";
        break;
    case 39:
        savethefunction_rvar = "壬寅";
        break;
    case 40:
        savethefunction_rvar = "癸卯";
        break;
    case 41:
        savethefunction_rvar = "甲辰";
        break;
    case 42:
        savethefunction_rvar = "乙巳";
        break;
    case 43:
        savethefunction_rvar = "丙午";
        break;
    case 44:
        savethefunction_rvar = "丁未";
        break;
    case 45:
        savethefunction_rvar = "戊申";
        break;
    case 46:
        savethefunction_rvar = "己酉";
        break;
    case 47:
        savethefunction_rvar = "庚戌";
        break;
    case 48:
        savethefunction_rvar = "辛亥";
        break;
    case 49:
        savethefunction_rvar = "壬子";
        break;
    case 50:
        savethefunction_rvar = "癸丑";
        break;
    case 51:
        savethefunction_rvar = "甲寅";
        break;
    case 52:
        savethefunction_rvar = "乙卯";
        break;
    case 53:
        savethefunction_rvar = "丙辰";
        break;
    case 54:
        savethefunction_rvar = "丁巳";
        break;
    case 55:
        savethefunction_rvar = "戊午";
        break;
    case 56:
        savethefunction_rvar = "己未";
        break;
    case 57:
        savethefunction_rvar = "庚申";
        break;
    case 58:
        savethefunction_rvar = "辛酉";
        break;
    case 59:
        savethefunction_rvar = "壬戌";
        break;
    case 60:
        savethefunction_rvar = "癸亥";
    }
    return savethefunction_rvar;
}

//流年－－－－－－－－－－－－－－－－－－－－－－－－
function lnstr(nian, qys) {
    var nianx;
    var nianxs, nrizis;
    //------------------------------
    var i, m, tzjs, tz = createMultiDimArray('8');
    var ln = createMultiDimArray('100'),
    lns = createMultiDimArray('100');

    for (i = 1; i <= 100; i++) {
        //计算年干支---------------------------
        nianxs = ((nian + qys + i - 1 - 3 * 1) % (60 * 1));
        if (nianxs <= 60 && nianxs > 0) {
            nianx = ((nian + qys + i - 1 - 3 * 1) % (60 * 1));
        } else if (nianxs > 60) {
            nianx = ((nian + qys + i - 1 - 3 * 1) % (60 * 1)) - 60;
        } else {
            nianx = 60;
        }
        nrizis = nianx;
        lns[i] = ngz(nrizis); // + CStr(nian + i - 1 + qys) + "年 "
    }
    //tzjs = nian + 1 - 1 + qys + 9
    for (i = 1; i <= 8; i++) {
        tz[i] = (nian + i - 1 + qys + 9) + (9 * i - 9);
    }
    savethefunction_rvar = lns[1] + lns[11] + lns[21] + lns[31] + lns[41] + lns[51] + lns[61] + lns[71] + lns[2] + lns[12] + lns[22] + lns[32] + lns[42] + lns[52] + lns[62] + lns[72] + lns[3] + lns[13] + lns[23] + lns[33] + lns[43] + lns[53] + lns[63] + lns[73] + lns[4] + lns[14] + lns[24] + lns[34] + lns[44] + lns[54] + lns[64] + lns[74] + lns[5] + lns[15] + lns[25] + lns[35] + lns[45] + lns[55] + lns[65] + lns[75] + lns[6] + lns[16] + lns[26] + lns[36] + lns[46] + lns[56] + lns[66] + lns[76] + lns[7] + lns[17] + lns[27] + lns[37] + lns[47] + lns[57] + lns[67] + lns[77] + lns[8] + lns[18] + lns[28] + lns[38] + lns[48] + lns[58] + lns[68] + lns[78] + lns[9] + lns[19] + lns[29] + lns[39] + lns[49] + lns[59] + lns[69] + lns[79] + lns[10] + lns[20] + lns[30] + lns[40] + lns[50] + lns[60] + lns[70] + lns[80] + CStr(tz[1]) + CStr(tz[2]) + CStr(tz[3]) + CStr(tz[4]) + CStr(tz[5]) + CStr(tz[6]) + CStr(tz[7]) + CStr(tz[8]);

    return savethefunction_rvar;
}

//旬空------------------------------------------------------------------------
function xkys(gz) {
    if (gz == "甲子" || gz == "乙丑") {
        savethefunction_rvar = "(戌亥)";
    }
    if (gz == "丙寅" || gz == "丁卯") {
        savethefunction_rvar = "(戌亥)";
    }
    if (gz == "戊辰" || gz == "己巳") {
        savethefunction_rvar = "(戌亥)";
    }
    if (gz == "庚午" || gz == "辛未") {
        savethefunction_rvar = "(戌亥)";
    }
    if (gz == "壬申" || gz == "癸酉") {
        savethefunction_rvar = "(戌亥)";
    }
    if (gz == "甲戌" || gz == "乙亥") {
        savethefunction_rvar = "(申酉)";
    }
    if (gz == "丙子" || gz == "丁丑") {
        savethefunction_rvar = "(申酉)";
    }
    if (gz == "戊寅" || gz == "己卯") {
        savethefunction_rvar = "(申酉)";
    }
    if (gz == "庚辰" || gz == "辛巳") {
        savethefunction_rvar = "(申酉)";
    }
    if (gz == "壬午" || gz == "癸未") {
        savethefunction_rvar = "(申酉)";
    }
    if (gz == "甲申" || gz == "乙酉") {
        savethefunction_rvar = "(午未)";
    }
    if (gz == "丙戌" || gz == "丁亥") {
        savethefunction_rvar = "(午未)";
    }
    if (gz == "戊子" || gz == "己丑") {
        savethefunction_rvar = "(午未)";
    }
    if (gz == "庚寅" || gz == "辛卯") {
        savethefunction_rvar = "(午未)";
    }
    if (gz == "壬辰" || gz == "癸巳") {
        savethefunction_rvar = "(午未)";
    }
    if (gz == "甲午" || gz == "乙未") {
        savethefunction_rvar = "(辰巳)";
    }
    if (gz == "丙申" || gz == "丁酉") {
        savethefunction_rvar = "(辰巳)";
    }
    if (gz == "戊戌" || gz == "己亥") {
        savethefunction_rvar = "(辰巳)";
    }
    if (gz == "庚子" || gz == "辛丑") {
        savethefunction_rvar = "(辰巳)";
    }
    if (gz == "壬寅" || gz == "癸卯") {
        savethefunction_rvar = "(辰巳)";
    }
    if (gz == "甲辰" || gz == "乙巳") {
        savethefunction_rvar = "(寅卯)";
    }
    if (gz == "丙午" || gz == "丁未") {
        savethefunction_rvar = "(寅卯)";
    }
    if (gz == "戊申" || gz == "己酉") {
        savethefunction_rvar = "(寅卯)";
    }
    if (gz == "庚戌" || gz == "辛亥") {
        savethefunction_rvar = "(寅卯)";
    }
    if (gz == "壬子" || gz == "癸丑") {
        savethefunction_rvar = "(寅卯)";
    }
    if (gz == "甲寅" || gz == "乙卯") {
        savethefunction_rvar = "(子丑)";
    }
    if (gz == "丙辰" || gz == "丁巳") {
        savethefunction_rvar = "(子丑)";
    }
    if (gz == "戊午" || gz == "己未") {
        savethefunction_rvar = "(子丑)";
    }
    if (gz == "庚申" || gz == "辛酉") {
        savethefunction_rvar = "(子丑)";
    }
    if (gz == "壬戌" || gz == "癸亥") {
        savethefunction_rvar = "(子丑)";
    }
    return savethefunction_rvar;
}

//四柱八字函数=========================================================
function szstr(n, y, r, h, f, xb, ms) {
    var nga = createMultiDimArray('10');
    var nzb = createMultiDimArray('12');
    nga[1] = "甲";
    nga[2] = "乙";
    nga[3] = "丙";
    nga[4] = "丁";
    nga[5] = "戊";
    nga[6] = "己";
    nga[7] = "庚";
    nga[8] = "辛";
    nga[9] = "壬";
    nga[10] = "癸";
    nzb[1] = "子";
    nzb[2] = "丑";
    nzb[3] = "寅";
    nzb[4] = "卯";
    nzb[5] = "辰";
    nzb[6] = "巳";
    nzb[7] = "午";
    nzb[8] = "未";
    nzb[9] = "申";
    nzb[10] = "酉";
    nzb[11] = "戌";
    nzb[12] = "亥";

    //获得时间干支字符====================
    var t_str, st_str;
    t_str = bz(n, y, r, h, f, 1);
    //st_str = "四柱：" + "    " + Mid(t_str, 1, 2) + "    " + Mid(t_str, 5, 2) + "    " + Mid(t_str, 9, 2) + "    " + Mid(t_str, 13, 2)
    //st_str = "四柱：" + "    " + "<br>"  + Mid(t_str, 1, 2) + "    " +  "<br>" + Mid(t_str, 5, 2) + "    " +  "<br>" + Mid(t_str, 9, 2) + "    " + "<br>" + Mid(t_str, 13, 2)
    //mind5 debug
    //获得农历============================
    var nlstr, yl, sx;
    nlstr = nl(n, y, r, yl);
    //判断造和顺逆－－－－－－－－－－－－
    var zao, shunni;
    if (xb == "男") {
        zao = "乾造";
    } else {
        zao = "坤造";
    }
    var gfse;
    gfse = gfs(Mid(t_str, 1, 1));
    if (((gfse * 1) % (2 * 1)) == 0 && zao == "坤造") {
        shunni = "顺";
    }
    if (((gfse * 1) % (2 * 1)) != 0 && zao == "乾造") {
        shunni = "顺";
    }
    if (((gfse * 1) % (2 * 1)) == 0 && zao == "乾造") {
        shunni = "逆";
    }
    if (((gfse * 1) % (2 * 1)) != 0 && zao == "坤造") {
        shunni = "逆";
    }
    //判断旬空======================================
    var xkstr;
    xkstr = xkys(Mid(t_str, 10, 2));
    //判断节气和起运岁－－－－－－－－－－－－－－－－
    var ntstr = createMultiDimArray('2'),
    ngz,
    strdates;
    ntstr[1] = nstr(Math.floor(n));
    ntstr[2] = tnstr(Math.floor(n));
    strdates = y + "/" + r + "/" + n + " " + h + ":" + f;
    var nlyjx;
    nlyjx = CDate(strdates);
    //获得上个节气时间
    var jqstr, yunsui, suishu = createMultiDimArray('9');
    var jqcha;
    //计算与上下节气相差日数－－－－－－－－－－－Str((jqcha / 1440 Mod 3) * 4)
    jqstr = yueganzi(n, nlyjx, Mid(t_str, 1, 1), shunni, ntstr[1], ntstr[2], 2);
    jqcha = Math.floor(jqstr);

    var yuenum;
    //yuenum = Int(((jqcha / 1440 Mod 3) * 4)) + Int(y)
    yuenum = Math.floor((((jqcha / 1440 * 1) % (3 * 1))) * 4) + Math.floor(y);
    if (yuenum > 12) {
        yuenum = yuenum - 12;
    }
    yunsui = " " + CStr(Math.floor(jqcha / 24 / 3)) + "岁" + CStr(Math.floor(((jqcha / 24 * 1) % (3 * 1))) * 4) + "个月起运" + "～" + "                 " + CStr(Math.floor(n) + Math.floor(jqcha / 24 / 3)) + "年" + CStr(yuenum) + "月交运";
    var scha;
    scha = Math.floor(jqcha / 24 / 3);
    //判断节气－－－－－－－－－－－－－－－－－－－－－
    var jqstry;
    //jqstry = jqstrtb(n, nlyjx, ntstr(1), ntstr(2))
    //判断大运－－－－－－－－－－－－－－－－－
    var dayung = createMultiDimArray('10');
    var dayunz = createMultiDimArray('10');
    var dayun = createMultiDimArray('10');
    var suishu = createMultiDimArray('9');
    var ys1, ys2;
    ys1 = Mid(t_str, 5, 1);
    ys2 = Mid(t_str, 6, 1);
    var i;
    if (shunni == "顺") {
        for (i = 1; i <= 9; i++) {
            if (gfs(ys1) + i - 1 > 10) {
                dayung[i] = gfs(ys1) + i - 10 - 1;
            } else {
                dayung[i] = gfs(ys1) + i - 1;
            }
            if (zfs(ys2) + i - 1 > 12) {
                dayunz[i] = zfs(ys2) + i - 1 - 12;
            } else {
                dayunz[i] = zfs(ys2) + i - 1;
            }
            dayun[i] = nga[dayung[i]] + nzb[dayunz[i]];
            suishu[i] = CStr((Math.floor(jqcha / 24 / 3)) + (10 * i - 10));
        }
    } else {
        for (i = 1; i <= 9; i++) {
            if (gfs(ys1) - i + 1 < 1) {
                dayung[i] = gfs(ys1) - i + 10 + 1;
            } else {
                dayung[i] = gfs(ys1) - i + 1;
            }
            if (zfs(ys2) - i + 1 < 1) {
                dayunz[i] = zfs(ys2) - i + 12 + 1;
            } else {
                dayunz[i] = zfs(ys2) - i + 1;
            }
            dayun[i] = nga[dayung[i]] + nzb[dayunz[i]];
            suishu[i] = CStr((Math.floor(jqcha / 24 / 3)) + (10 * i - 10));
        }
    }
    var dntstr = createMultiDimArray('8');
    for (i = 1; i <= 8; i++) {
        dntstr[i] = CStr(_jsCint(n) + _jsCint(suishu[i]));
    }    
    //显示大运和岁数++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
    var ss_tr, dy_tr, dn_tr;
    dy_tr = "</b>大运：</b>" + " " + dayun[2] + " " + dayun[3] + " " + dayun[4] + " " + dayun[5] + " " + dayun[6] + " " + dayun[7] + " " + dayun[8] + " " + dayun[9];
    ss_tr = "</b>岁数：　</b>" + suishu[1] + "　 " + suishu[2] + "　 " + suishu[3] + "　 " + suishu[4] + "　 " + suishu[5] + "　" + suishu[6] + "　 " + suishu[7] + "　" + suishu[8];
    dn_tr = "　　　 " + dntstr[1] + dntstr[2] + dntstr[3] + dntstr[4] + dntstr[5] + dntstr[6] + dntstr[7] + dntstr[8];

    //判断地支藏干－－－－－－－－－－－－－－－－－－－－－－－－－－－
    var cg = createMultiDimArray('12'),
    dcgtr = createMultiDimArray('3'),
    dz = createMultiDimArray('4');
    dz[1] = Mid(t_str, 2, 1);
    dz[2] = Mid(t_str, 6, 1);
    dz[3] = Mid(t_str, 10, 1);
    dz[4] = Mid(t_str, 14, 1);
    dcgtr[1] = dzcg(Mid(t_str, 2, 1));
    dcgtr[2] = Mid(t_str, 10, 1);
    dcgtr[3] = dzcg(Mid(t_str, 14, 1));
    //年地支藏干－－－－－－
    cg[1] = Mid(dcgtr[1], 3, 1);
    cg[2] = Mid(dcgtr[1], 1, 1);
    cg[3] = Mid(dcgtr[1], 2, 1);
    //月地支藏干－－－－－－
    cg[4] = Mid(dzcg(Mid(t_str, 6, 1)), 3, 1);
    cg[5] = Mid(dzcg(Mid(t_str, 6, 1)), 1, 1);
    cg[6] = Mid(dzcg(Mid(t_str, 6, 1)), 2, 1);
    //日地支藏干－－－－－－
    cg[7] = Mid(dzcg(dcgtr[2]), 3, 1);
    cg[8] = Mid(dzcg(dcgtr[2]), 1, 1);
    cg[9] = Mid(dzcg(dcgtr[2]), 2, 1);
    //时地支藏干－－－－－－
    cg[10] = Mid(dcgtr[3], 3, 1);
    cg[11] = Mid(dcgtr[3], 1, 1);
    cg[12] = Mid(dcgtr[3], 2, 1);
    //显示地支藏干++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
    var cg_str;
    cg_str = "         " + cg[1] + cg[2] + cg[3] + "  " + cg[4] + cg[5] + cg[6] + "  " + cg[7] + cg[8] + cg[9] + "  " + cg[10] + cg[11] + cg[12];

    //判断干支阴阳＝＝＝＝＝＝＝＝＝
    var gans = createMultiDimArray('4');
    gans[1] = gfs(Mid(t_str, 1, 1));
    gans[2] = gfs(Mid(t_str, 5, 1));
    gans[3] = gfs(Mid(t_str, 9, 1));
    gans[4] = gfs(Mid(t_str, 13, 1));
    var gyy = createMultiDimArray('16');
    gyy[1] = yy(gans[1]); //ng
    gyy[2] = yy(gans[2]); //yg
    gyy[3] = yy(gans[3]); //rg
    gyy[4] = yy(gans[4]); //sg
    //判断年月日时干五行＝＝＝＝＝＝＝＝
    var gwxs = createMultiDimArray('16');
    gwxs[1] = gwxc(gans[1]);
    gwxs[2] = gwxc(gans[2]);
    gwxs[3] = gwxc(gans[3]);
    gwxs[4] = gwxc(gans[4]);
    //判断十神－－－－－－－－－－－－－－－－－－－－－－－－－－－－－
    var ssg = createMultiDimArray('15');
    ssg[1] = shishen(gwxs[1], gwxs[3], gyy[1], gyy[3]); //n
    ssg[2] = shishen(gwxs[2], gwxs[3], gyy[2], gyy[3]); //y
    ssg[3] = shishen(gwxs[4], gwxs[3], gyy[4], gyy[3]); //s
    for (i = 5; i <= 16; i++) {
        gyy[i] = yy(gfs(cg[i - 4]));
        gwxs[i] = gwxc(gfs(cg[i - 4]));
        ssg[i - 1] = shishen(gwxs[i], gwxs[3], gyy[i], gyy[3]);
        if (cg[i - 4] == "　") {
            ssg[i + 3 - 4] = "　";
        }
    }
    //显示十神++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
    var ssrtra = createMultiDimArray('2');
    ssrtra[1] = "           " + ssg[1] + "      " + ssg[2] + "     " + "日元" + "     " + ssg[3];
    ssrtra[2] = "         " + ssg[4] + ssg[5] + ssg[6] + "  " + ssg[7] + ssg[8] + ssg[9] + "  " + ssg[10] + ssg[11] + ssg[12] + "  " + ssg[13] + ssg[14] + ssg[15];
    //判断生死帝旺－－判断四柱纳音－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－
    var ssdw = createMultiDimArray('4'),
    ssstr,
    nystr,
    tgz = createMultiDimArray('4');
    tgz[1] = Mid(t_str, 1, 2);
    tgz[2] = Mid(t_str, 5, 2);
    tgz[3] = Mid(t_str, 9, 2);
    tgz[4] = Mid(t_str, 13, 2);
    for (i = 1; i <= 4; i++) {
        ssdw[i] = dwb[gans[3], dz[i]];
    }
    //ssstr = "四支旺衰：" + ssdw(1) + "、" + ssdw(2) + "、" + ssdw(3) + "、" + ssdw(4)
    nystr = "<div  style='border-radius:4px;width: 97%; height: 20px; border: 1px solid transparent;background-color:#C0C0C0;padding:2px;font-size:13px;text-shadow:1px 2px 1px #fff; color:#000;'><b>纳音：</b>" + nys(tgz[1]) + "、" + nys(tgz[2]) + "、" + nys(tgz[3]) + "、" + nys(tgz[4]) + "</div><br>";
    //计算小运流年=========================================
    var xyln, sgz, dnian, ln, xyln_tr;
    sgz = Mid(t_str, 13, 2);
    xyln = xystr[shunni, sgz];
    ln = lnstr(Math.floor(n), scha); //流年
    xyln_tr = ln + "<br>" + "论断：";
    //'修改小运流年显示=================================
    var lr = createMultiDimArray('80');
    for (i = 1; i <= 80; i++) {
        lr[i] = "<div STYLE='width:36px; height:28px; text-align:center;background-color:#e6e6e6;margin:1px;float:left;font-size:10px;'>" + Mid(ln, (2 * i - 1), 2) + "</div>";

    }
    var zyp = createMultiDimArray('8');
    for (i = 1; i <= 8; i++) {
        zyp[i] = Mid(Mid(ln, 161), (4 * i - 3), 4);
    }
var sr=createMultiDimArray('9');var yr=createMultiDimArray('9');var nr=createMultiDimArray('9');var zr=createMultiDimArray('9');var zrstyle;zrstyle="<div STYLE='width:36px; height:28px; text-align:center;background-color: #99CCFF;margin:1px;float:left;font-size:10px;'>";for(i=1;i<=9;i++){yr[i]=zrstyle+suishu[i]+"</div>";sr[i]="<div STYLE='width:36px; height:28px; text-align:center;background-color: #FF9933;margin:1px;float:left;font-size:10px;'>"+dayun[i]+"</div>";nr[i]=zrstyle+dntstr[i]+"</div>";zr[i]=zrstyle+zyp[i]+"</div>";}
var kr=createMultiDimArray('14');var krstyle;krstyle="<div STYLE='width:43px; height:28px; text-align:center;background-color: #99CCFF;margin:1px;float:left;font-size:10px;'>";kr[1]=krstyle+"</b>岁数:</b>"+"</div>";kr[2]=krstyle+"</b>大运:</b>"+"</div>";kr[3]=krstyle+"</b></b>"+"</div>";kr[4]=krstyle+"</b>流年:</b>"+"</div>";kr[5]=krstyle+"</b>止于:</b>"+"</div>";kr[6]=krstyle+"</b>起于:</b>"+"</div>";var op=createMultiDimArray('6');var lp=createMultiDimArray('10');op[1]="<div STYLE='position: absolute'>"+kr[1]+yr[1]+yr[2]+yr[3]+yr[4]+yr[5]+yr[6]+yr[7]+yr[8]+"</div>";op[2]="<div STYLE='position: absolute'>"+kr[2]+sr[2]+sr[3]+sr[4]+sr[5]+sr[6]+sr[7]+sr[8]+sr[9]+"</div>";op[3]="<div STYLE='position: absolute'>"+kr[6]+nr[1]+nr[2]+nr[3]+nr[4]+nr[5]+nr[6]+nr[7]+nr[8]+"</div>";op[4]="<div STYLE='position: absolute'>"+kr[5]+zr[1]+zr[2]+zr[3]+zr[4]+zr[5]+zr[6]+zr[7]+zr[8]+"</div>";lp[1]="<div STYLE='position: absolute'>"+kr[4]+lr[1]+lr[2]+lr[3]+lr[4]+lr[5]+lr[6]+lr[7]+lr[8]+"</div><br>";for(i=2;i<=10;i++){lp[i]="<div STYLE='position: absolute'>"+kr[3]+lr[8*i-7]+lr[8*i-6]+lr[8*i-5]+lr[8*i-4]+lr[8*i-3]+lr[8*i-2]+lr[8*i-1]+lr[8*i-0]+"</div><br>";}
var xkstry,st_str1;xkstry=xkys(Mid(t_str,10,2));var pstyle;pstyle="<div STYLE='width:60px; height:20px; text-align:center;background-color: #fff;margin:1px;float:left;font-size:14px;'>";pstylw="<div STYLE='position: absolute;width:60px; height:20px; text-align:center;background-color: #f3f3f3;margin:1px;float:left;font-size:14px;'>";st_str="<div STYLE='border-radius:4px;width:317px; background-color: #fff;font-size:16px;padding:10px'><b>  【四柱】</b>"+"    "+"<br>"+ssg[1]+"　<b>"+Mid(t_str,1,2)+"</b>　　"+cg[1]+cg[2]+cg[3]+"<br>"+"　　　　　　"+ssg[4]+ssg[5]+ssg[6]+"　"+"<br>"+ssg[2]+"　<b>"+Mid(t_str,5,2)+"</b>　　"+cg[4]+cg[5]+cg[6]+"<br>"+"　　　　　　"+ssg[7]+ssg[8]+ssg[9]+"　"+"<br>"+"日"+"　<b>"+Mid(t_str,9,2)+"</b>　　"+cg[7]+cg[8]+cg[9]+"<br>"+"　　　　　　"+ssg[10]+ssg[11]+ssg[12]+"　"+"<br>"+ssg[3]+"　<b>"+Mid(t_str,13,2)+"</b>　　"+cg[10]+cg[11]+cg[12]+"<br>"+"　　　　　　"+ssg[13]+ssg[14]+ssg[15]+"</div>";st_str1="<div STYLE='border-radius:4px;width:93%; background-color: #fff;font-size:13px;padding:12px'>"+"<b>  【四柱】</b> "+zao+shunni+"排"+"    "+"<b><hr>"+"　　"+ssg[1]+"　　　"+ssg[2]+"　　　"+"<b>日元</b>"+"　　　"+ssg[3]+"<br>"+"　　"+"<b>"+Mid(t_str,1,2)+"</b>"+"　　　<b>"+Mid(t_str,5,2)+"</b>　　　<b>"+Mid(t_str,9,2)+"</b>　　　<b>"+Mid(t_str,13,2)+"</b>"+"<br>交运："+yunsui+"</div>";savethefunction_rvar="<div style='padding:6px;'><div  style='border-radius:4px;width: 96%;  border: 1px solid transparent;padding:6px;background-color:#C0C0C0;font-size:14px;text-shadow:0px 0px 0px #ffff00; color:#000;'<b>公元：</b>"+n+"年"+y+"月"+r+"日"+h+"时～农历："+" "+nlstr+"日</div>"+" "+st_str1+"</b>"+op[1]+"<br>"+op[2]+"<br>"+op[3]+"<br>" + lp[1] + lp[2] + lp[3] + lp[4] + lp[5] + lp[6] + lp[7] + lp[8] + lp[9] + lp[10] + op[4]+"<br></div>";

    return savethefunction_rvar;
}

var db = "";

window.onload = function() {

    if (window.openDatabase) {

        //打开数据库，不存在数据库则会自动创建 
        db = window.openDatabase("dqimen", "1.0", "HTML5 Database API example", 200000);

        //创建表 
        db.transaction(function(tx) {

            tx.executeSql("create table  baiyun_records(sy TEXT, sj TEXT, ld TEXT, key TEXT)", [],
            function(tx) {

                //alert("创建表成功")  NSB.MsgBox("创建表成功! " ,0," ");
            },
            function(tx, error) {

                //alert("创建表失败，错误信息:"+error.message );
            });

        });

    } else {

        alert("不支持WebDatabase");

    }

}

//删除数据库表 
function drop() {

    db.transaction(function(tx) {

        tx.executeSql("drop table baiyun_records", [],
        function(tx) {

            //alert('删除数据库表成功');
            NSB.MsgBox("删除数据库表成功! ", 0, " ");

        },
        function(tx, error) {

            alert("删除数据库表失败，错误信息:" + error.message);

        });

    });

    //释放资源 
    db = null;

}

function add(sy, sj, ld, key) {

    //var sy = mi2.getValue(1) var sj = mi2.getValue(2);
    //var ld = mi2.getValue(3) var key= mi2.getValue(4);
    db.transaction(function(tx) {
        tx.executeSql("insert into baiyun_records VALUES(?, ?, ?, ?)", [sy, sj, ld, key],
        function(tx) {

            //alert("添加成功");
            NSB.MsgBox("添加成功! ", 0, " ");
        },
        function(tx, error) {

            alert("添加数据失败，错误信息:" + error.message);

        });

    });

}

function show() {

    db.transaction(function(tx) {

        tx.executeSql("select * from baiyun_records", [],
        function(tx, result) {

            for (var i = 0; i < result.rows.length; i++) {
                var item = result.rows.item(i);

                //alert(item['sy']+"."+item['sj']+"."+item['ld']);
                im1.addItem(im1.getItemCount(), item['sy'], item['ld']);
                im1.refresh();
            }

        },
        function(tx, error) {

            alert("查询数据失败，错误信息:" + error.message);

        });

    });

}

function showv(choice) {

    db.transaction(function(tx) {

        tx.executeSql("select * from baiyun_records", [],
        function(tx, result) {

            var item = result.rows.item(choice);

            //alert(item['sy']+"."+item['sj']+"."+item['ld']) im1.addItem(im1.getItemCount(),item['sy'],item['ld']);
            mi1.setValue(1, item['sy']);
            mi1.setValue(2, item['sj']);
            mi1.setValue(3, item['ld']);
            mi1.setValue(4, item['key']);

        },
        function(tx, error) {

            alert("查询数据失败，错误信息:" + error.message);

        });

    });

}

function deleted(key) {
    db.transaction(function(tx) {
        tx.executeSql('delete from baiyun_records where key=?;', [key],
        function(tx, result) {

            //alert("删除成功");
            NSB.MsgBox("删除成功! ", 0, " ");
            im1.refresh();
            //myrefresh()
        },
        function(tx, error) {

            alert("删除数据失败，错误信息:" + error.message);

        });

    });

}
function myrefresh() {
    window.location.reload();
    //document.getElementById(Form2).reset()
}
//修改数据tx.executeSql(' UPDATE SETS SET value = ? WHERE key = ? ',['hahaha',1],function(tx,result){},function(tx,error){ }) UPDATE page_settings SET fname=?, bgcolor=?, font=?, favcar=? WHERE id = 1", [fname, bg, font, car]);
//INSERT OR REPLACE INTO "customerData" VALUES("John","Kemeny","80")
//UPDATE Person SET Address = 'Zhongshan 23', City = 'Nanjing' WHERE LastName = 'Wilson'
function UPDATE(sy, sj, ld, key) {

    db.transaction(function(tx) {
        tx.executeSql("UPDATE baiyun_records set sy=?,sj=?,ld=? WHERE key=?", [sy, sj, ld, key],
        function(tx) {

            //alert("修改成功");
            NSB.MsgBox("修改成功! ", 0, " ");
        },
        function(tx, error) {

            alert("添加数据失败，错误信息:" + error.message);

        });

    });

}

window.addEventListener('load',function() {
    Form1.style.display = 'block';
    if (typeof(Form1.onshow) == 'function') {
        Form1.onshow()
    };
    Main();
},false);
var NSBCurrentForm = Form1;

ne();
TITLE = "提醒";
function boc() {
    var i;
    //年月日获取
    //获取年============================================================
    for (i = 1; i <= 135; i++) {   // 改02：更改时间选项1925-2100(176)
        ComboBox1.children[0].options[i] = new Option(i + 1924, i + 1924);
        newComboBox1.children[0].options[i] = new Option(i + 1924, i + 1924);
    }
    ComboBox1.children[0].options[0] = new Option(Year(CDATE(new Date())), Year(CDATE(new Date())));
    //获取月============================================================
    for (i = 1; i <= 12; i++) {
        ComboBox2.children[0].options[i] = new Option(i, i);
    }
    ComboBox2.children[0].options[0] = new Option(Month(CDATE(new Date())), Month(CDATE(new Date())));
    //获取日============================================================
    for (i = 1; i <= 31; i++) {
        ComboBox3.children[0].options[i] = new Option(i, i);
    }
    ComboBox3.children[0].options[0] = new Option(Day(CDATE(new Date())), Day(CDATE(new Date())));
    //获取时============================================================
    for (i = 0; i <= 23; i++) {
        ComboBox4.children[0].options[i] = new Option(i, i);
    }
    ComboBox4.children[0].options[0] = new Option(Hour(CDATE(new Date())), Hour(CDATE(new Date())));
    ComboBox4.children[0].options[24] = new Option(0, 0);
    //获取分============================================================
    for (i = 0; i <= 59; i++) {
        ComboBox5.children[0].options[i] = new Option(i, i);
    }
    ComboBox5.children[0].options[0] = new Option(Minute(dateadd("s", 0, new Date())), Minute(dateadd("s", 0, new Date())));
    ComboBox5.children[0].options[60] = new Option(0, 0);
    //排列局============================================================
    ComboBox6.children[0].options[0] = new Option("道家", "道家");
    ComboBox6.children[0].options[1] = new Option("阳1", "阳1");
    ComboBox6.children[0].options[2] = new Option("阳2", "阳2");
    ComboBox6.children[0].options[3] = new Option("阳3", "阳3");
    ComboBox6.children[0].options[4] = new Option("阳4", "阳4");
    ComboBox6.children[0].options[5] = new Option("阳5", "阳5");
    ComboBox6.children[0].options[6] = new Option("阳6", "阳6");
    ComboBox6.children[0].options[7] = new Option("阳7", "阳7");
    ComboBox6.children[0].options[8] = new Option("阳8", "阳8");
    ComboBox6.children[0].options[9] = new Option("阳9", "阳9");
    ComboBox6.children[0].options[10] = new Option("阴1", "阴1");
    ComboBox6.children[0].options[11] = new Option("阴2", "阴2");
    ComboBox6.children[0].options[12] = new Option("阴3", "阴3");
    ComboBox6.children[0].options[13] = new Option("阴4", "阴4");
    ComboBox6.children[0].options[14] = new Option("阴5", "阴5");
    ComboBox6.children[0].options[15] = new Option("阴6", "阴6");
    ComboBox6.children[0].options[16] = new Option("阴7", "阴7");
    ComboBox6.children[0].options[17] = new Option("阴8", "阴8");
    ComboBox6.children[0].options[18] = new Option("阴9", "阴9");
    //盘的模式==========================================================
    ComboBox7.children[0].options[0] = new Option("时家", "时家");
    ComboBox7.children[0].options[1] = new Option("刻家", "刻家");
    //获取时间参数========================================================
}
var i;
//年月日获取
//获取年============================================================
for (i = 1; i <= 176; i++) { // 改03(同02)：更改时间选项1925-2100(176)
    ComboBox1.children[0].options[i] = new Option(i + 1924, i + 1924);
}
ComboBox1.children[0].options[0] = new Option(Year(CDATE(new Date())), Year(CDATE(new Date())));
//获取月============================================================
for (i = 1; i <= 12; i++) {
    ComboBox2.children[0].options[i] = new Option(i, i);
}
ComboBox2.children[0].options[0] = new Option(Month(CDATE(new Date())), Month(CDATE(new Date())));
//获取日============================================================
for (i = 1; i <= 31; i++) {
    ComboBox3.children[0].options[i] = new Option(i, i);
}
ComboBox3.children[0].options[0] = new Option(Day(CDATE(new Date())), Day(CDATE(new Date())));
//获取时============================================================
for (i = 0; i <= 23; i++) {
    ComboBox4.children[0].options[i] = new Option(i, i);
}
ComboBox4.children[0].options[0] = new Option(Hour(CDATE(new Date())), Hour(CDATE(new Date())));
ComboBox4.children[0].options[24] = new Option(0, 0);
//获取分============================================================
for (i = 0; i <= 59; i++) {
    ComboBox5.children[0].options[i] = new Option(i, i);
}
ComboBox5.children[0].options[0] = new Option(Minute(dateadd("s", 0, new Date())), Minute(dateadd("s", 0, new Date())));
ComboBox5.children[0].options[60] = new Option(0, 0);
//排列局============================================================
ComboBox6.children[0].options[0] = new Option("道家", "道家");
ComboBox6.children[0].options[1] = new Option("阳1", "阳1");
ComboBox6.children[0].options[2] = new Option("阳2", "阳2");
ComboBox6.children[0].options[3] = new Option("阳3", "阳3");
ComboBox6.children[0].options[4] = new Option("阳4", "阳4");
ComboBox6.children[0].options[5] = new Option("阳5", "阳5");
ComboBox6.children[0].options[6] = new Option("阳6", "阳6");
ComboBox6.children[0].options[7] = new Option("阳7", "阳7");
ComboBox6.children[0].options[8] = new Option("阳8", "阳8");
ComboBox6.children[0].options[9] = new Option("阳9", "阳9");
ComboBox6.children[0].options[10] = new Option("阴1", "阴1");
ComboBox6.children[0].options[11] = new Option("阴2", "阴2");
ComboBox6.children[0].options[12] = new Option("阴3", "阴3");
ComboBox6.children[0].options[13] = new Option("阴4", "阴4");
ComboBox6.children[0].options[14] = new Option("阴5", "阴5");
ComboBox6.children[0].options[15] = new Option("阴6", "阴6");
ComboBox6.children[0].options[16] = new Option("阴7", "阴7");
ComboBox6.children[0].options[17] = new Option("阴8", "阴8");
ComboBox6.children[0].options[18] = new Option("阴9", "阴9");
//盘的模式==========================================================
ComboBox7.children[0].options[0] = new Option("时家", "时家");
ComboBox7.children[0].options[1] = new Option("刻家", "刻家");
//获取时间参数========================================================
//时间参数获取完毕====================================================
var MJu, nga = createMultiDimArray('10'),
nzb = createMultiDimArray('12');
nga[1] = "甲";
nga[2] = "乙";
nga[3] = "丙";
nga[4] = "丁";
nga[5] = "戊";
nga[6] = "己";
nga[7] = "庚";
nga[8] = "辛";
nga[9] = "壬";
nga[10] = "癸";
nzb[1] = "子";
nzb[2] = "丑";
nzb[3] = "寅";
nzb[4] = "卯";
nzb[5] = "辰";
nzb[6] = "巳";
nzb[7] = "午";
nzb[8] = "未";
nzb[9] = "申";
nzb[10] = "酉";
nzb[11] = "戌";
nzb[12] = "亥";
//计算奇门函数========================================================
var y, m, r, t, f, ju;
y = ComboBox1.childNodes[0].value;
m = ComboBox2.childNodes[0].value;
r = ComboBox3.childNodes[0].value;
t = ComboBox4.childNodes[0].value;
f = ComboBox5.childNodes[0].value;
ju = ComboBox7.childNodes[0].value;
//Label7.textContent=bz(y,m,r,t,f,ju)






var calendar = {

    /**
      * 农历1900-2100的润大小信息表
      * @Array Of Property
      * @return Hex
      */
    lunarInfo:[0x04bd8,0x04ae0,0x0a570,0x054d5,0x0d260,0x0d950,0x16554,0x056a0,0x09ad0,0x055d2,//1900-1909
            0x04ae0,0x0a5b6,0x0a4d0,0x0d250,0x1d255,0x0b540,0x0d6a0,0x0ada2,0x095b0,0x14977,//1910-1919
            0x04970,0x0a4b0,0x0b4b5,0x06a50,0x06d40,0x1ab54,0x02b60,0x09570,0x052f2,0x04970,//1920-1929
            0x06566,0x0d4a0,0x0ea50,0x06e95,0x05ad0,0x02b60,0x186e3,0x092e0,0x1c8d7,0x0c950,//1930-1939
            0x0d4a0,0x1d8a6,0x0b550,0x056a0,0x1a5b4,0x025d0,0x092d0,0x0d2b2,0x0a950,0x0b557,//1940-1949
            0x06ca0,0x0b550,0x15355,0x04da0,0x0a5b0,0x14573,0x052b0,0x0a9a8,0x0e950,0x06aa0,//1950-1959
            0x0aea6,0x0ab50,0x04b60,0x0aae4,0x0a570,0x05260,0x0f263,0x0d950,0x05b57,0x056a0,//1960-1969
            0x096d0,0x04dd5,0x04ad0,0x0a4d0,0x0d4d4,0x0d250,0x0d558,0x0b540,0x0b6a0,0x195a6,//1970-1979
            0x095b0,0x049b0,0x0a974,0x0a4b0,0x0b27a,0x06a50,0x06d40,0x0af46,0x0ab60,0x09570,//1980-1989
            0x04af5,0x04970,0x064b0,0x074a3,0x0ea50,0x06b58,0x055c0,0x0ab60,0x096d5,0x092e0,//1990-1999
            0x0c960,0x0d954,0x0d4a0,0x0da50,0x07552,0x056a0,0x0abb7,0x025d0,0x092d0,0x0cab5,//2000-2009
            0x0a950,0x0b4a0,0x0baa4,0x0ad50,0x055d9,0x04ba0,0x0a5b0,0x15176,0x052b0,0x0a930,//2010-2019
            0x07954,0x06aa0,0x0ad50,0x05b52,0x04b60,0x0a6e6,0x0a4e0,0x0d260,0x0ea65,0x0d530,//2020-2029
            0x05aa0,0x076a3,0x096d0,0x04afb,0x04ad0,0x0a4d0,0x1d0b6,0x0d250,0x0d520,0x0dd45,//2030-2039
            0x0b5a0,0x056d0,0x055b2,0x049b0,0x0a577,0x0a4b0,0x0aa50,0x1b255,0x06d20,0x0ada0,//2040-2049
            /**Add By JJonline@JJonline.Cn**/
            0x14b63,0x09370,0x049f8,0x04970,0x064b0,0x168a6,0x0ea50, 0x06b20,0x1a6c4,0x0aae0,//2050-2059
            0x0a2e0,0x0d2e3,0x0c960,0x0d557,0x0d4a0,0x0da50,0x05d55,0x056a0,0x0a6d0,0x055d4,//2060-2069
            0x052d0,0x0a9b8,0x0a950,0x0b4a0,0x0b6a6,0x0ad50,0x055a0,0x0aba4,0x0a5b0,0x052b0,//2070-2079
            0x0b273,0x06930,0x07337,0x06aa0,0x0ad50,0x14b55,0x04b60,0x0a570,0x054e4,0x0d160,//2080-2089
            0x0e968,0x0d520,0x0daa0,0x16aa6,0x056d0,0x04ae0,0x0a9d4,0x0a2d0,0x0d150,0x0f252,//2090-2099
            0x0d520],//2100

    /**
      * 公历每个月份的天数普通表
      * @Array Of Property
      * @return Number
      */
    solarMonth:[31,28,31,30,31,30,31,31,30,31,30,31],

    /**
      * 天干地支之天干速查表
      * @Array Of Property trans["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"]
      * @return Cn string
      */
    Gan:["\u7532","\u4e59","\u4e19","\u4e01","\u620a","\u5df1","\u5e9a","\u8f9b","\u58ec","\u7678"],

    /**
      * 天干地支之地支速查表
      * @Array Of Property
      * @trans["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"]
      * @return Cn string
      */
    Zhi:["\u5b50","\u4e11","\u5bc5","\u536f","\u8fb0","\u5df3","\u5348","\u672a","\u7533","\u9149","\u620c","\u4ea5"],

    /**
      * 天干地支之地支速查表<=>生肖
      * @Array Of Property
      * @trans["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"]
      * @return Cn string
      */
    Animals:["\u9f20","\u725b","\u864e","\u5154","\u9f99","\u86c7","\u9a6c","\u7f8a","\u7334","\u9e21","\u72d7","\u732a"],

    /**
      * 24节气速查表
      * @Array Of Property
      * @trans["小寒","大寒","立春","雨水","惊蛰","春分","清明","谷雨","立夏","小满","芒种","夏至","小暑","大暑","立秋","处暑","白露","秋分","寒露","霜降","立冬","小雪","大雪","冬至"]
      * @return Cn string
      */
    solarTerm:["\u5c0f\u5bd2","\u5927\u5bd2","\u7acb\u6625","\u96e8\u6c34","\u60ca\u86f0","\u6625\u5206","\u6e05\u660e","\u8c37\u96e8","\u7acb\u590f","\u5c0f\u6ee1","\u8292\u79cd","\u590f\u81f3","\u5c0f\u6691","\u5927\u6691","\u7acb\u79cb","\u5904\u6691","\u767d\u9732","\u79cb\u5206","\u5bd2\u9732","\u971c\u964d","\u7acb\u51ac","\u5c0f\u96ea","\u5927\u96ea","\u51ac\u81f3"],

    /**
      * 1900-2100各年的24节气日期速查表
      * @Array Of Property
      * @return 0x string For splice
      */
    sTermInfo:['9778397bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e','97bcf97c3598082c95f8c965cc920f',
              '97bd0b06bdb0722c965ce1cfcc920f','b027097bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e',
              '97bcf97c359801ec95f8c965cc920f','97bd0b06bdb0722c965ce1cfcc920f','b027097bd097c36b0b6fc9274c91aa',
              '97b6b97bd19801ec9210c965cc920e','97bcf97c359801ec95f8c965cc920f','97bd0b06bdb0722c965ce1cfcc920f',
              'b027097bd097c36b0b6fc9274c91aa','9778397bd19801ec9210c965cc920e','97b6b97bd19801ec95f8c965cc920f',
              '97bd09801d98082c95f8e1cfcc920f','97bd097bd097c36b0b6fc9210c8dc2','9778397bd197c36c9210c9274c91aa',
              '97b6b97bd19801ec95f8c965cc920e','97bd09801d98082c95f8e1cfcc920f','97bd097bd097c36b0b6fc9210c8dc2',
              '9778397bd097c36c9210c9274c91aa','97b6b97bd19801ec95f8c965cc920e','97bcf97c3598082c95f8e1cfcc920f',
              '97bd097bd097c36b0b6fc9210c8dc2','9778397bd097c36c9210c9274c91aa','97b6b97bd19801ec9210c965cc920e',
              '97bcf97c3598082c95f8c965cc920f','97bd097bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa',
              '97b6b97bd19801ec9210c965cc920e','97bcf97c3598082c95f8c965cc920f','97bd097bd097c35b0b6fc920fb0722',
              '9778397bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e','97bcf97c359801ec95f8c965cc920f',
              '97bd097bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e',
              '97bcf97c359801ec95f8c965cc920f','97bd097bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa',
              '97b6b97bd19801ec9210c965cc920e','97bcf97c359801ec95f8c965cc920f','97bd097bd07f595b0b6fc920fb0722',
              '9778397bd097c36b0b6fc9210c8dc2','9778397bd19801ec9210c9274c920e','97b6b97bd19801ec95f8c965cc920f',
              '97bd07f5307f595b0b0bc920fb0722','7f0e397bd097c36b0b6fc9210c8dc2','9778397bd097c36c9210c9274c920e',
              '97b6b97bd19801ec95f8c965cc920f','97bd07f5307f595b0b0bc920fb0722','7f0e397bd097c36b0b6fc9210c8dc2',
              '9778397bd097c36c9210c9274c91aa','97b6b97bd19801ec9210c965cc920e','97bd07f1487f595b0b0bc920fb0722',
              '7f0e397bd097c36b0b6fc9210c8dc2','9778397bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e',
              '97bcf7f1487f595b0b0bb0b6fb0722','7f0e397bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa',
              '97b6b97bd19801ec9210c965cc920e','97bcf7f1487f595b0b0bb0b6fb0722','7f0e397bd097c35b0b6fc920fb0722',
              '9778397bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e','97bcf7f1487f531b0b0bb0b6fb0722',
              '7f0e397bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa','97b6b97bd19801ec9210c965cc920e',
              '97bcf7f1487f531b0b0bb0b6fb0722','7f0e397bd07f595b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa',
              '97b6b97bd19801ec9210c9274c920e','97bcf7f0e47f531b0b0bb0b6fb0722','7f0e397bd07f595b0b0bc920fb0722',
              '9778397bd097c36b0b6fc9210c91aa','97b6b97bd197c36c9210c9274c920e','97bcf7f0e47f531b0b0bb0b6fb0722',
              '7f0e397bd07f595b0b0bc920fb0722','9778397bd097c36b0b6fc9210c8dc2','9778397bd097c36c9210c9274c920e',
              '97b6b7f0e47f531b0723b0b6fb0722','7f0e37f5307f595b0b0bc920fb0722','7f0e397bd097c36b0b6fc9210c8dc2',
              '9778397bd097c36b0b70c9274c91aa','97b6b7f0e47f531b0723b0b6fb0721','7f0e37f1487f595b0b0bb0b6fb0722',
              '7f0e397bd097c35b0b6fc9210c8dc2','9778397bd097c36b0b6fc9274c91aa','97b6b7f0e47f531b0723b0b6fb0721',
              '7f0e27f1487f595b0b0bb0b6fb0722','7f0e397bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa',
              '97b6b7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722','7f0e397bd097c35b0b6fc920fb0722',
              '9778397bd097c36b0b6fc9274c91aa','97b6b7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722',
              '7f0e397bd097c35b0b6fc920fb0722','9778397bd097c36b0b6fc9274c91aa','97b6b7f0e47f531b0723b0b6fb0721',
              '7f0e27f1487f531b0b0bb0b6fb0722','7f0e397bd07f595b0b0bc920fb0722','9778397bd097c36b0b6fc9274c91aa',
              '97b6b7f0e47f531b0723b0787b0721','7f0e27f0e47f531b0b0bb0b6fb0722','7f0e397bd07f595b0b0bc920fb0722',
              '9778397bd097c36b0b6fc9210c91aa','97b6b7f0e47f149b0723b0787b0721','7f0e27f0e47f531b0723b0b6fb0722',
              '7f0e397bd07f595b0b0bc920fb0722','9778397bd097c36b0b6fc9210c8dc2','977837f0e37f149b0723b0787b0721',
              '7f07e7f0e47f531b0723b0b6fb0722','7f0e37f5307f595b0b0bc920fb0722','7f0e397bd097c35b0b6fc9210c8dc2',
              '977837f0e37f14998082b0787b0721','7f07e7f0e47f531b0723b0b6fb0721','7f0e37f1487f595b0b0bb0b6fb0722',
              '7f0e397bd097c35b0b6fc9210c8dc2','977837f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721',
              '7f0e27f1487f531b0b0bb0b6fb0722','7f0e397bd097c35b0b6fc920fb0722','977837f0e37f14998082b0787b06bd',
              '7f07e7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722','7f0e397bd097c35b0b6fc920fb0722',
              '977837f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722',
              '7f0e397bd07f595b0b0bc920fb0722','977837f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721',
              '7f0e27f1487f531b0b0bb0b6fb0722','7f0e397bd07f595b0b0bc920fb0722','977837f0e37f14998082b0787b06bd',
              '7f07e7f0e47f149b0723b0787b0721','7f0e27f0e47f531b0b0bb0b6fb0722','7f0e397bd07f595b0b0bc920fb0722',
              '977837f0e37f14998082b0723b06bd','7f07e7f0e37f149b0723b0787b0721','7f0e27f0e47f531b0723b0b6fb0722',
              '7f0e397bd07f595b0b0bc920fb0722','977837f0e37f14898082b0723b02d5','7ec967f0e37f14998082b0787b0721',
              '7f07e7f0e47f531b0723b0b6fb0722','7f0e37f1487f595b0b0bb0b6fb0722','7f0e37f0e37f14898082b0723b02d5',
              '7ec967f0e37f14998082b0787b0721','7f07e7f0e47f531b0723b0b6fb0722','7f0e37f1487f531b0b0bb0b6fb0722',
              '7f0e37f0e37f14898082b0723b02d5','7ec967f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721',
              '7f0e37f1487f531b0b0bb0b6fb0722','7f0e37f0e37f14898082b072297c35','7ec967f0e37f14998082b0787b06bd',
              '7f07e7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722','7f0e37f0e37f14898082b072297c35',
              '7ec967f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722',
              '7f0e37f0e366aa89801eb072297c35','7ec967f0e37f14998082b0787b06bd','7f07e7f0e47f149b0723b0787b0721',
              '7f0e27f1487f531b0b0bb0b6fb0722','7f0e37f0e366aa89801eb072297c35','7ec967f0e37f14998082b0723b06bd',
              '7f07e7f0e47f149b0723b0787b0721','7f0e27f0e47f531b0723b0b6fb0722','7f0e37f0e366aa89801eb072297c35',
              '7ec967f0e37f14998082b0723b06bd','7f07e7f0e37f14998083b0787b0721','7f0e27f0e47f531b0723b0b6fb0722',
              '7f0e37f0e366aa89801eb072297c35','7ec967f0e37f14898082b0723b02d5','7f07e7f0e37f14998082b0787b0721',
              '7f07e7f0e47f531b0723b0b6fb0722','7f0e36665b66aa89801e9808297c35','665f67f0e37f14898082b0723b02d5',
              '7ec967f0e37f14998082b0787b0721','7f07e7f0e47f531b0723b0b6fb0722','7f0e36665b66a449801e9808297c35',
              '665f67f0e37f14898082b0723b02d5','7ec967f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721',
              '7f0e36665b66a449801e9808297c35','665f67f0e37f14898082b072297c35','7ec967f0e37f14998082b0787b06bd',
              '7f07e7f0e47f531b0723b0b6fb0721','7f0e26665b66a449801e9808297c35','665f67f0e37f1489801eb072297c35',
              '7ec967f0e37f14998082b0787b06bd','7f07e7f0e47f531b0723b0b6fb0721','7f0e27f1487f531b0b0bb0b6fb0722'],

    /**
      * 数字转中文速查表
      * @Array Of Property
      * @trans ['日','一','二','三','四','五','六','七','八','九','十']
      * @return Cn string
      */
    nStr1:["\u65e5","\u4e00","\u4e8c","\u4e09","\u56db","\u4e94","\u516d","\u4e03","\u516b","\u4e5d","\u5341"],

    /**
      * 日期转农历称呼速查表
      * @Array Of Property
      * @trans ['初','十','廿','卅']
      * @return Cn string
      */
    nStr2:["\u521d","\u5341","\u5eff","\u5345"],

    /**
      * 月份转农历称呼速查表
      * @Array Of Property
      * @trans ['正','一','二','三','四','五','六','七','八','九','十','冬','腊']
      * @return Cn string
      */
    nStr3:["\u6b63","\u4e8c","\u4e09","\u56db","\u4e94","\u516d","\u4e03","\u516b","\u4e5d","\u5341","\u51ac","\u814a"],

    /**
      * 返回农历y年一整年的总天数
      * @param lunar Year
      * @return Number
      * @eg:var count = calendar.lYearDays(1987) ;//count=387
      */
    lYearDays:function(y) {
        var i, sum = 348;
        for(i=0x8000; i>0x8; i>>=1) { sum += (this.lunarInfo[y-1900] & i)? 1: 0; }
        return(sum+this.leapDays(y));
    },

    /**
      * 返回农历y年闰月是哪个月；若y年没有闰月 则返回0
      * @param lunar Year
      * @return Number (0-12)
      * @eg:var leapMonth = calendar.leapMonth(1987) ;//leapMonth=6
      */
    leapMonth:function(y) { //闰字编码 \u95f0
        return(this.lunarInfo[y-1900] & 0xf);
    },

    /**
      * 返回农历y年闰月的天数 若该年没有闰月则返回0
      * @param lunar Year
      * @return Number (0、29、30)
      * @eg:var leapMonthDay = calendar.leapDays(1987) ;//leapMonthDay=29
      */
    leapDays:function(y) {
        if(this.leapMonth(y))  {
            return((this.lunarInfo[y-1900] & 0x10000)? 30: 29);
        }
        return(0);
    },

    /**
      * 返回农历y年m月（非闰月）的总天数，计算m为闰月时的天数请使用leapDays方法
      * @param lunar Year
      * @return Number (-1、29、30)
      * @eg:var MonthDay = calendar.monthDays(1987,9) ;//MonthDay=29
      */
    monthDays:function(y,m) {
        if(m>12 || m<1) {return -1}//月份参数从1至12，参数错误返回-1
        return( (this.lunarInfo[y-1900] & (0x10000>>m))? 30: 29 );
    },

    /**
      * 返回公历(!)y年m月的天数
      * @param solar Year
      * @return Number (-1、28、29、30、31)
      * @eg:var solarMonthDay = calendar.leapDays(1987) ;//solarMonthDay=30
      */
    solarDays:function(y,m) {
        if(m>12 || m<1) {return -1} //若参数错误 返回-1
        var ms = m-1;
        if(ms==1) { //2月份的闰平规律测算后确认返回28或29
            return(((y%4 == 0) && (y%100 != 0) || (y%400 == 0))? 29: 28);
        }else {
            return(this.solarMonth[ms]);
        }
    },

    /**
     * 农历年份转换为干支纪年
     * @param  lYear 农历年的年份数
     * @return Cn string
     */
    toGanZhiYear:function(lYear) {
        var ganKey = (lYear - 3) % 10;
        var zhiKey = (lYear - 3) % 12;
        if(ganKey == 0) ganKey = 10;//如果余数为0则为最后一个天干
        if(zhiKey == 0) zhiKey = 12;//如果余数为0则为最后一个地支
        return this.Gan[ganKey-1] + this.Zhi[zhiKey-1];

    },

    /**
     * 公历月、日判断所属星座
     * @param  cMonth [description]
     * @param  cDay [description]
     * @return Cn string
     */
    toAstro:function(cMonth,cDay) {
        var s   = "\u9b54\u7faf\u6c34\u74f6\u53cc\u9c7c\u767d\u7f8a\u91d1\u725b\u53cc\u5b50\u5de8\u87f9\u72ee\u5b50\u5904\u5973\u5929\u79e4\u5929\u874e\u5c04\u624b\u9b54\u7faf";
        var arr = [20,19,21,21,21,22,23,23,23,23,22,22];
        return s.substr(cMonth*2 - (cDay < arr[cMonth-1] ? 2 : 0),2) + "\u5ea7";//座
    },

    /**
      * 传入offset偏移量返回干支
      * @param offset 相对甲子的偏移量
      * @return Cn string
      */
    toGanZhi:function(offset) {
        return this.Gan[offset%10] + this.Zhi[offset%12];
    },

    /**
      * 传入公历(!)y年获得该年第n个节气的公历日期
      * @param y公历年(1900-2100)；n二十四节气中的第几个节气(1~24)；从n=1(小寒)算起
      * @return day Number
      * @eg:var _24 = calendar.getTerm(1987,3) ;//_24=4;意即1987年2月4日立春
      */
    getTerm:function(y,n) {
        if(y<1900 || y>2100) {return -1;}
        if(n<1 || n>24) {return -1;}
        var _table = this.sTermInfo[y-1900];
        var _info = [
            parseInt('0x'+_table.substr(0,5)).toString() ,
            parseInt('0x'+_table.substr(5,5)).toString(),
            parseInt('0x'+_table.substr(10,5)).toString(),
            parseInt('0x'+_table.substr(15,5)).toString(),
            parseInt('0x'+_table.substr(20,5)).toString(),
            parseInt('0x'+_table.substr(25,5)).toString()
        ];
        var _calday = [
            _info[0].substr(0,1),
            _info[0].substr(1,2),
            _info[0].substr(3,1),
            _info[0].substr(4,2),

            _info[1].substr(0,1),
            _info[1].substr(1,2),
            _info[1].substr(3,1),
            _info[1].substr(4,2),

            _info[2].substr(0,1),
            _info[2].substr(1,2),
            _info[2].substr(3,1),
            _info[2].substr(4,2),

            _info[3].substr(0,1),
            _info[3].substr(1,2),
            _info[3].substr(3,1),
            _info[3].substr(4,2),

            _info[4].substr(0,1),
            _info[4].substr(1,2),
            _info[4].substr(3,1),
            _info[4].substr(4,2),

            _info[5].substr(0,1),
            _info[5].substr(1,2),
            _info[5].substr(3,1),
            _info[5].substr(4,2),
        ];
        return parseInt(_calday[n-1]);
    },

    /**
      * 传入农历数字月份返回汉语通俗表示法
      * @param lunar month
      * @return Cn string
      * @eg:var cnMonth = calendar.toChinaMonth(12) ;//cnMonth='腊月'
      */
    toChinaMonth:function(m) { // 月 => \u6708
        if(m>12 || m<1) {return -1} //若参数错误 返回-1
        var s = this.nStr3[m-1];
        s+= "\u6708";//加上月字
        return s;
    },

    /**
      * 传入农历日期数字返回汉字表示法
      * @param lunar day
      * @return Cn string
      * @eg:var cnDay = calendar.toChinaDay(21) ;//cnMonth='廿一'
      */
    toChinaDay:function(d){ //日 => \u65e5
        var s;
        switch (d) {
            case 10:
            s = '\u521d\u5341'; break;
        case 20:
            s = '\u4e8c\u5341'; break;
            break;
        case 30:
            s = '\u4e09\u5341'; break;
            break;
        default :
            s = this.nStr2[Math.floor(d/10)];
            s += this.nStr1[d%10];
        }
        return(s);
    },

    /**
      * 年份转生肖[!仅能大致转换] => 精确划分生肖分界线是“立春”
      * @param y year
      * @return Cn string
      * @eg:var animal = calendar.getAnimal(1987) ;//animal='兔'
      */
    getAnimal: function(y) {
        return this.Animals[(y - 4) % 12]
    },

    /**
      * 传入阳历年月日获得详细的公历、农历object信息 <=>JSON
      * @param y  solar year
      * @param m  solar month
      * @param d  solar day
      * @return JSON object
      * @eg:console.log(calendar.solar2lunar(1987,11,01));
      */
    solar2lunar:function (y,m,d) { //参数区间1900.1.31~2100.12.31
        console.log("y:"+y);
        //年份限定、上限
        if(y<1900 || y>2100) {
            return -1;// undefined转换为数字变为NaN
        }
        //公历传参最下限
        if(y==1900&&m==1&&d<31) {
            return 555;
        }
        //未传参  获得当天
        if(!y) {
            var objDate = new Date();
        }else {
            var objDate = new Date(y,parseInt(m)-1,d)
        }
        var i, leap=0, temp=0;
        //修正ymd参数
        var y = objDate.getFullYear(),
            m = objDate.getMonth()+1,
            d = objDate.getDate();
        var offset = (Date.UTC(objDate.getFullYear(),objDate.getMonth(),objDate.getDate()) - Date.UTC(1900,0,31))/86400000;
        for(i=1900; i<2101 && offset>0; i++) {
            temp    = this.lYearDays(i);
            offset -= temp;
        }
        if(offset<0) {
            offset+=temp; i--;
        }

        //是否今天
        var isTodayObj = new Date(),
            isToday    = false;
        if(isTodayObj.getFullYear()==y && isTodayObj.getMonth()+1==m && isTodayObj.getDate()==d) {
            isToday = true;
        }
        //星期几
        var nWeek = objDate.getDay(),
           cWeek  = this.nStr1[nWeek];
        //数字表示周几顺应天朝周一开始的惯例
        if(nWeek==0) {
            nWeek = 7;
        }
        //农历年
        var year   = i;
        var leap   = this.leapMonth(i); //闰哪个月
        var isLeap = false;

        //效验闰月
        for(i=1; i<13 && offset>0; i++) {
            //闰月
            if(leap>0 && i==(leap+1) && isLeap==false){
                --i;
                isLeap = true; temp = this.leapDays(year); //计算农历闰月天数
            }
            else{
                temp = this.monthDays(year, i);//计算农历普通月天数
            }
            //解除闰月
            if(isLeap==true && i==(leap+1)) { isLeap = false; }
            offset -= temp;
        }
        // 闰月导致数组下标重叠取反
        if(offset==0 && leap>0 && i==leap+1)
        {
            if(isLeap){
                isLeap = false;
            }else{
                isLeap = true; --i;
            }
        }
        if(offset<0)
        {
            offset += temp; --i;
        }
        //农历月
        var month      = i;
        //农历日
        var day        = offset + 1;
        //天干地支处理
        var sm         = m-1;
        var gzY        = this.toGanZhiYear(year);

        // 当月的两个节气
        // bugfix-2017-7-24 11:03:38 use lunar Year Param `y` Not `year`
        var firstNode  = this.getTerm(y,(m*2-1));//返回当月「节」为几日开始
        var secondNode = this.getTerm(y,(m*2));//返回当月「节」为几日开始

        // 依据12节气修正干支月
        var gzM        = this.toGanZhi((y-1900)*12+m+11);
        if(d>=firstNode) {
            gzM        = this.toGanZhi((y-1900)*12+m+12);
        }

        //传入的日期的节气与否
        var isTerm = false;
        var Term   = null;
        if(firstNode==d) {
            isTerm  = true;
            Term    = this.solarTerm[m*2-2];
        }
        if(secondNode==d) {
            isTerm  = true;
            Term    = this.solarTerm[m*2-1];
        }
        //日柱 当月一日与 1900/1/1 相差天数
        var dayCyclical = Date.UTC(y,sm,1,0,0,0,0)/86400000+25567+10;
        var gzD         = this.toGanZhi(dayCyclical+d-1);
        //该日期所属的星座
        var astro       = this.toAstro(m,d);

        return {'lYear':year,'lMonth':month,'lDay':day,'Animal':this.getAnimal(year),'IMonthCn':(isLeap?"\u95f0":'')+this.toChinaMonth(month),'IDayCn':this.toChinaDay(day),'cYear':y,'cMonth':m,'cDay':d,'gzYear':gzY,'gzMonth':gzM,'gzDay':gzD,'isToday':isToday,'isLeap':isLeap,'nWeek':nWeek,'ncWeek':"\u661f\u671f"+cWeek,'isTerm':isTerm,'Term':Term,'astro':astro};
    },

    /**
      * 传入农历年月日以及传入的月份是否闰月获得详细的公历、农历object信息 <=>JSON
      * @param y  lunar year
      * @param m  lunar month
      * @param d  lunar day
      * @param isLeapMonth  lunar month is leap or not.[如果是农历闰月第四个参数赋值true即可]
      * @return JSON object
      * @eg:console.log(calendar.lunar2solar(1987,9,10));
      */
    lunar2solar:function(y,m,d,isLeapMonth) {   //参数区间1900.1.31~2100.12.1
        var isLeapMonth = !!isLeapMonth;
        var leapOffset  = 0;
        var leapMonth   = this.leapMonth(y);
        var leapDay     = this.leapDays(y);
        if(isLeapMonth&&(leapMonth!=m)) {
            return -1;
        }//传参要求计算该闰月公历 但该年得出的闰月与传参的月份并不同
        if(y==2100&&m==12&&d>1 || y==1900&&m==1&&d<31) {
            console.log(22222);

        return -1;}//超出了最大极限值

        var day  = this.monthDays(y,m); //菲闰月天数
        var _day = day;
        //bugFix 2016-9-25
        //if month is leap, _day use leapDays method
        if(isLeapMonth) {
            _day = this.leapDays(y,m); //闰月天数
        }
        if(y < 1900 || y > 2100 || d > _day) {
            console.log(3333);

        return -1;}//参数合法性效验

        //计算农历的时间差
        var offset = 0;
        for(var i=1900;i<y;i++) {
            offset+=this.lYearDays(i); //返回农历y年一整年的总天数
        }
        var leap = 0,isAdd= false;
        for(var i=1;i<m;i++) {
            leap = this.leapMonth(y); //闰那个月
            if(!isAdd) {//处理闰月
                if(leap<=i && leap>0) {
                    offset+=this.leapDays(y);isAdd = true;
                }
            }
            offset+=this.monthDays(y,i);
        }
        //转换闰月农历 需补充该年闰月的前一个月的时差
        if(isLeapMonth) {offset+=day;}
        //1900年农历正月一日的公历时间为1900年1月30日0时0分0秒(该时间也是本农历的最开始起始点)
        var stmap   =   Date.UTC(1900,1,30,0,0,0);
        var calObj  =   new Date((offset+d-31)*86400000+stmap);
        var cY      =   calObj.getUTCFullYear();
        var cM      =   calObj.getUTCMonth()+1;
        var cD      =   calObj.getUTCDate();
        return this.solar2lunar(cY,cM,cD);
    }
};

huansuanFn();



function huansuanFn(){
    var hsyd = calendar.solar2lunar(Year(CDATE(new Date())),Month(CDATE(new Date())),Day(CDATE(new Date())));
    console.log(hsyd);
    var i;
    //年月日获取
    //获取年============================================================
    for (i = 1; i <= 135; i++) { // 改03(同02)：更改时间选项1925-2100(176)
        newComboBox1.children[0].options[i] = new Option(i + 1924, i + 1924);
    }

    newComboBox1.children[0].options[0] = new Option(Year(CDATE(new Date())), Year(CDATE(new Date())));

    //获取月============================================================
    var monthHash = ['', '正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '冬月', '腊月'];
    for (i = 1; i < monthHash.length; i++) {
        newComboBox2.children[0].options[i] = new Option(monthHash[i], i);
    }
     newComboBox2.children[0].options[0] = new Option(hsyd.IMonthCn, hsyd.lMonth);

    //获取日============================================================
    // var hsDayArr =[];
    for(var i = 1;i<=31;i++){
       var tmp,numString="一二三四五六七八九十";

        tmp=(i<11)?"初":((i<20)?"十":((i<30)?"廿":"三十"));
        if (i%10!=0||i==10){
          tmp+=numString.charAt((i-1)%10);
        }
        // hsDayArr[i] = tmp;
        newComboBox3.children[0].options[i] = new Option(tmp, i);
    }
    newComboBox3.children[0].options[0] = new Option(hsyd.IDayCn, hsyd.lDay);

    newComboBox1.children[0].options[0].selected = true;
    newComboBox2.children[0].options[0].selected = true;
    newComboBox3.children[0].options[0].selected = true;
}


newButton1.onclick = function() {
    savethefunction_rvar = "";
    // if (localStorage.n1b2 != undefined) {
        var nly = parseInt(newComboBox1.childNodes[0].value);
        var nlm = parseInt(newComboBox2.childNodes[0].value);
        var nlr = parseInt(newComboBox3.childNodes[0].value);
        var nr = 0;var nrflag = document.getElementById('nlInput').checked;
        if(nrflag){
            nr = nlm;
        }
        var  newtoSolar= calendar.lunar2solar(nly,nlm,nlr,nrflag);
        if(newtoSolar<=0){
            alert('输入日期有误！')
            return;
        }
        console.log(nly,nlm,nlr,nrflag,newtoSolar);
        ComboBox1.childNodes[0].value = newtoSolar.cYear;
        ComboBox2.childNodes[0].value = newtoSolar.cMonth;
        ComboBox3.childNodes[0].value = newtoSolar.cDay;
        return;
    // } else {
    //     alertWin("白云奇门", "<div style='padding-top:70px;font-size:14px;'>软件未注册，请退出此窗口，点击确认注册</div>", 300, 200);
    // }

    return savethefunction_rvar;
}


//
//
//
//
//
//
//窗口转换============================================================
function tuichu() {
    nsbDOMAttr(Form3, 'style.display', "none");
    nsbDOMAttr(Form4, 'style.display', "none");
    nsbDOMAttr(Form1, 'style.display', "none");
    nsbDOMAttr(Form5, 'style.display', "none");
    nsbDOMAttr(Form2, 'style.display', "none");
    Form2.style.webkitTransform = "translateX(0px)";
    document.write("<a href='javascript:window.close();'>" + "请按返回键退出" + "</a>");
}

function form2show() {
    nsbDOMAttr(Form3, 'style.display', "none");
    nsbDOMAttr(Form4, 'style.display', "none");
    nsbDOMAttr(Form1, 'style.display', "none");
    nsbDOMAttr(Form5, 'style.display', "none");
    nsbDOMAttr(Form2, 'style.display', "block");
    Form2.style.webkitTransform = "translateX(0px)";
}
function form1show() {
    nsbDOMAttr(Form3, 'style.display', "none");
    nsbDOMAttr(Form2, 'style.display', "none");
    nsbDOMAttr(Form5, 'style.display', "none");
    nsbDOMAttr(Form4, 'style.display', "none");
    nsbDOMAttr(Form6, 'style.display', "none");
    nsbDOMAttr(Form1, 'style.display', "block");
    Form1.style.webkitTransform = "translateX(0px)";
}
function form3show() {
    nsbDOMAttr(Form1, 'style.display', "none");
    nsbDOMAttr(Form2, 'style.display', "none");
    nsbDOMAttr(Form4, 'style.display', "none");
    nsbDOMAttr(Form5, 'style.display', "none");
    nsbDOMAttr(Form3, 'style.display', "block");
    Form3.style.webkitTransform = "translateX(0px)";
}
function form4show() {
    nsbDOMAttr(Form1, 'style.display', "none");
    nsbDOMAttr(Form2, 'style.display', "none");
    nsbDOMAttr(Form3, 'style.display', "none");
    nsbDOMAttr(Form5, 'style.display', "none");
    nsbDOMAttr(Form6, 'style.display', "none");
    nsbDOMAttr(Form4, 'style.display', "block");
    Form4.style.webkitTransform = "translateX(0px)";
}
function form5show() {
    nsbDOMAttr(Form1, 'style.display', "none");
    nsbDOMAttr(Form2, 'style.display', "none");
    nsbDOMAttr(Form3, 'style.display', "none");
    nsbDOMAttr(Form4, 'style.display', "none");
    nsbDOMAttr(Form5, 'style.display', "block");
    nsbDOMAttr(Form7, 'style.display', "none");


    Form5.style.webkitTransform = "translateX(0px)";
    HTMLview1.refresh();
}
function form6show() {
    nsbDOMAttr(Form1, 'style.display', "none");
    nsbDOMAttr(Form2, 'style.display', "none");
    nsbDOMAttr(Form3, 'style.display', "none");
    nsbDOMAttr(Form4, 'style.display', "none");
    nsbDOMAttr(Form5, 'style.display', "none");
    nsbDOMAttr(Form8, 'style.display', "none");
    nsbDOMAttr(Form6, 'style.display', "block");
    Form6.style.webkitTransform = "translateX(0px)";
}
function form7show() {
    nsbDOMAttr(Form1, 'style.display', "none");
    nsbDOMAttr(Form2, 'style.display', "none");
    nsbDOMAttr(Form3, 'style.display', "none");
    nsbDOMAttr(Form4, 'style.display', "none");
    nsbDOMAttr(Form5, 'style.display', "none");
    nsbDOMAttr(Form6, 'style.display', "none");
    nsbDOMAttr(Form7, 'style.display', "block");
    Form7.style.webkitTransform = "translateX(0px)";
}
function form8show() {
    nsbDOMAttr(Form1, 'style.display', "none");
    nsbDOMAttr(Form2, 'style.display', "none");
    nsbDOMAttr(Form3, 'style.display', "none");
    nsbDOMAttr(Form4, 'style.display', "none");
    nsbDOMAttr(Form5, 'style.display', "none");
    nsbDOMAttr(Form6, 'style.display', "none");
    nsbDOMAttr(Form7, 'style.display', "none");
    nsbDOMAttr(Form8, 'style.display', "block");
    Form7.style.webkitTransform = "translateX(0px)";
}
//计算八字函数========================================================
function bz(y, m, r, t, f, ke) {
    savethefunction_rvar = "";
    //计算年干支----------------------------------------------------------
    //计算年干支==================================================
    var ntstr = createMultiDimArray('2'),
    ngz,
    strdates,
    nriziss;
    var nlyjx;
    ntstr[1] = nstr(_jsCint(y));
    ntstr[2] = tnstr(_jsCint(y));
    strdates = y + "/" + m + "/" + r + " " + bhsz(t) + ":" + bhsz(f);
    nlyjx = CStr(strdates);
    nriziss = nrizis(y, nlyjx, ntstr[1], ntstr[2]);
    var nlyjc, nrizisc, nlyjb, nrizisb;
    nlyjc = datevalue("1/1/" + y);
    nlyjb = datevalue("3/1/" + y);
    nrizisc = nrizis(y, nlyjc, ntstr[1], ntstr[2]);
    nrizisb = nrizis(y, nlyjb, ntstr[1], ntstr[2]);
    //计算年干序数
    gxa = gan(nriziss);
    //计算年地支序数
    zya = zhi(nriziss);
    ngz = nga[gxa] + nzb[zya];

    //计算月干支-----------------------------------------------------------
    //计算月干支========================================
    var yueganzis, rgz;
    yueganzis = yueganzi(y, nlyjx, nga[gxa], "顺", ntstr[1], ntstr[2], 1);
    //mind5 八字计算?
    //计算日干支========================================
    var rizisw, rgx, rzy;
    rizisw = rizisba(y, m, r, t);
    rgx = gan(rizisw);
    rzy = zhi(rizisw);
    rgz = nga[rgx] + nzb[rzy];
    //计算时干支========================================
    var sgzs, sgxs;
    var sz, rg, sg, sgz, ksz;
    sgzs = sgzx(Math.floor(t));
    sz = nzb[sgzs];
    ksz = sz;
    rg = nga[rgx];
    sgxs = sgx(rg, sgzs);
    sg = nga[sgxs];
    sgz = sg + sz;
    //计算刻干支----------------------------------------------------------------
    var kestr, kg, kz, kettr, kmo;
    kestr = kxstr(Math.floor(t), sg, Math.floor(f));

    //显示=======================================================
    if (ke == 1) {
        savethefunction_rvar = ngz + "年." + yueganzis + "月." + rgz + "日." + sgz + "时";
    } else {
        savethefunction_rvar = yueganzis + "月." + rgz + "日." + sgz + "时." + kestr + "刻";
    }
    return savethefunction_rvar;
}
function bhsz(n) {
    savethefunction_rvar = "";
    if (n <= 9) {
        savethefunction_rvar = "0" + CStr(n);
    } else {
        savethefunction_rvar = CStr(n);
    }
    return savethefunction_rvar;
}
//调用的相关过程======================================================
function sgx(rgd, shix) {
    savethefunction_rvar = "";
    var sgjs;
    if (rgd == "甲" || rgd == "己") {
        sgjs = 0;
    }
    if (rgd == "乙" || rgd == "庚") {
        sgjs = 2;
    }
    if (rgd == "丙" || rgd == "辛") {
        sgjs = 4;
    }
    if (rgd == "丁" || rgd == "壬") {
        sgjs = 6;
    }
    if (rgd == "戊" || rgd == "癸") {
        sgjs = 8;
    }
    var shiganj;
    var shigan;
    shiganj = sgjs + shix;
    if (shiganj > 10) {
        shigan = shiganj - 10;
    } else {
        shigan = sgjs + shix;
    }
    savethefunction_rvar = shigan;
    return savethefunction_rvar;
}
function kxstr(shi, sg, fe) {
    savethefunction_rvar = "";
    //计算刻干支－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－
    var kestr = createMultiDimArray('1'),
    ke,
    fstr,
    kxs;
    var s, i, y;
    kestr[0] = "子丑寅卯辰巳";
    kestr[1] = "午未申酉戌亥";
    //判断刻上刻下－－－－－－－－－－
    if (((shi * 1) % (2 * 1)) != 0) {
        ke = kestr[0];
        y = 0;
    } else {
        ke = kestr[1];
        y = 30;
    }
    //调整==========================
    if (((shi * 1) % (2 * 1)) == 0 && fe >= 55) {
        ke = kestr[0];
    }
    if (((shi * 1) % (2 * 1)) != 0 && fe >= 55) {
        ke = kestr[1];
    }
    //提前5分钟入刻-------------------------------
    if (fe >= 5 && fe < 15) {
        kxs = 2;
    }
    if (fe >= 15 && fe < 25) {
        kxs = 3;
    }
    if (fe >= 25 && fe < 35) {
        kxs = 4;
    }
    if (fe >= 35 && fe < 45) {
        kxs = 5;
    }
    if (fe >= 45 && fe < 55) {
        kxs = 6;
    }
    if (fe >= 55 && fe <= 59) {
        kxs = 1;
    }
    if (fe < 5 && fe >= 0) {
        kxs = 1;
    }
    //计算刻－－－－－－－－－－－－－－－
    var kg, kz;
    kg = kngx(sgx(sg, zfs(Mid(ke, kxs, 1))));
    kz = Mid(ke, kxs, 1);

    //显示＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝
    savethefunction_rvar = kg + kz;
    return savethefunction_rvar;
}

function kngx(nln) {
    savethefunction_rvar = "";
    if (nln == 1) {
        savethefunction_rvar = "甲";
    }
    if (nln == 2) {
        savethefunction_rvar = "乙";
    }
    if (nln == 3) {
        savethefunction_rvar = "丙";
    }
    if (nln == 4) {
        savethefunction_rvar = "丁";
    }
    if (nln == 5) {
        savethefunction_rvar = "戊";
    }
    if (nln == 6) {
        savethefunction_rvar = "己";
    }
    if (nln == 7) {
        savethefunction_rvar = "庚";
    }
    if (nln == 8) {
        savethefunction_rvar = "辛";
    }
    if (nln == 9) {
        savethefunction_rvar = "壬";
    }
    if (nln == 10) {
        savethefunction_rvar = "癸";
    }
    return savethefunction_rvar;
}
function agys(ag) {
    savethefunction_rvar = "";
    if (ag == "戊") {
        savethefunction_rvar = 1;
    }
    if (ag == "己") {
        savethefunction_rvar = 2;
    }
    if (ag == "庚") {
        savethefunction_rvar = 3;
    }
    if (ag == "辛") {
        savethefunction_rvar = 4;
    }
    if (ag == "壬") {
        savethefunction_rvar = 5;
    }
    if (ag == "癸") {
        savethefunction_rvar = 6;
    }
    if (ag == "丁") {
        savethefunction_rvar = 7;
    }
    if (ag == "丙") {
        savethefunction_rvar = 8;
    }
    if (ag == "乙") {
        savethefunction_rvar = 9;
    }
    return savethefunction_rvar;
}
function agyss(agg) {
    savethefunction_rvar = "";
    if (agg == "戊") {
        savethefunction_rvar = 1;
    }
    if (agg == "乙") {
        savethefunction_rvar = 2;
    }
    if (agg == "丙") {
        savethefunction_rvar = 3;
    }
    if (agg == "丁") {
        savethefunction_rvar = 4;
    }
    if (agg == "癸") {
        savethefunction_rvar = 5;
    }
    if (agg == "壬") {
        savethefunction_rvar = 6;
    }
    if (agg == "辛") {
        savethefunction_rvar = 7;
    }
    if (agg == "庚") {
        savethefunction_rvar = 8;
    }
    if (agg == "己") {
        savethefunction_rvar = 9;
    }
    return savethefunction_rvar;
}
function tngx(gstr) {
    savethefunction_rvar = "";
    if (gstr == "甲") {
        savethefunction_rvar = 1;
    }
    if (gstr == "乙") {
        savethefunction_rvar = 2;
    }
    if (gstr == "丙") {
        savethefunction_rvar = 3;
    }
    if (gstr == "丁") {
        savethefunction_rvar = 4;
    }
    if (gstr == "戊") {
        savethefunction_rvar = 5;
    }
    if (gstr == "己") {
        savethefunction_rvar = 6;
    }
    if (gstr == "庚") {
        savethefunction_rvar = 7;
    }
    if (gstr == "辛") {
        savethefunction_rvar = 8;
    }
    if (gstr == "壬") {
        savethefunction_rvar = 9;
    }
    if (gstr == "癸") {
        savethefunction_rvar = 10;
    }
    return savethefunction_rvar;
}
function zfs(dz) {
    savethefunction_rvar = "";
    switch (dz) {
    case "子":
        savethefunction_rvar = 1;
        break;
    case "丑":
        savethefunction_rvar = 2;
        break;
    case "寅":
        savethefunction_rvar = 3;
        break;
    case "卯":
        savethefunction_rvar = 4;
        break;
    case "辰":
        savethefunction_rvar = 5;
        break;
    case "巳":
        savethefunction_rvar = 6;
        break;
    case "午":
        savethefunction_rvar = 7;
        break;
    case "未":
        savethefunction_rvar = 8;
        break;
    case "申":
        savethefunction_rvar = 9;
        break;
    case "酉":
        savethefunction_rvar = 10;
        break;
    case "戌":
        savethefunction_rvar = 11;
        break;
    case "亥":
        savethefunction_rvar = 12;
    }
    return savethefunction_rvar;
}
function sgx(rgd, shix) {
    savethefunction_rvar = "";
    var sgjs;
    if (rgd == "甲" || rgd == "己") {
        sgjs = 0;
    }
    if (rgd == "乙" || rgd == "庚") {
        sgjs = 2;
    }
    if (rgd == "丙" || rgd == "辛") {
        sgjs = 4;
    }
    if (rgd == "丁" || rgd == "壬") {
        sgjs = 6;
    }
    if (rgd == "戊" || rgd == "癸") {
        sgjs = 8;
    }
    var shiganj;
    var shigan;
    shiganj = sgjs + shix;
    if (shiganj > 10) {
        shigan = shiganj - 10;
    } else {
        shigan = sgjs + shix;
    }
    savethefunction_rvar = shigan;
    return savethefunction_rvar;
}
//时干支函数－－－－－－－－－－－－－－－－－－－－－
function sgzx(shid) {
    savethefunction_rvar = "";
    var shixs;
    if (shid == "1" || shid == "2") {
        shixs = 2;
    }
    if (shid == "3" || shid == "4") {
        shixs = 3;
    }
    if (shid == "5" || shid == "6") {
        shixs = 4;
    }
    if (shid == "7" || shid == "8") {
        shixs = 5;
    }
    if (shid == "9" || shid == "10") {
        shixs = 6;
    }
    if (shid == "11" || shid == "12") {
        shixs = 7;
    }
    if (shid == "13" || shid == "14") {
        shixs = 8;
    }
    if (shid == "15" || shid == "16") {
        shixs = 9;
    }
    if (shid == "17" || shid == "18") {
        shixs = 10;
    }
    if (shid == "19" || shid == "20") {
        shixs = 11;
    }
    if (shid == "21" || shid == "22") {
        shixs = 12;
    }
    if (shid == "23" || shid == "0") {
        shixs = 1;
    }
    savethefunction_rvar = shixs;
    return savethefunction_rvar;
}
//计算日干支函数－－－－－－－－－－－－－－－－－－
function rizisc(sniane, myuee, mrie, shi) {
    savethefunction_rvar = "";
    var ad = createMultiDimArray('2');
    var tstr;
    ad[1] = datevalue("1920/1/6");
    ad[2] = datevalue(sniane + "/" + myuee + "/" + mrie);
    tstr = datediff("d", ad[1], ad[2]);
    if (((tstr * 1) % (60 * 1)) == 0) {
        tstr = 60;
    }
    if (Math.floor(shi) == 23) {
        tstr = tstr + 1;
    } else {
        tstr = tstr;
    }
    savethefunction_rvar = tstr;
    return savethefunction_rvar;
}
//年干支函数－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－－
function nrizis(snian, nlyj, d, t) {
    savethefunction_rvar = "";
    var nianx;
    var nianxs;
    //计算年干支---------------------------DATEDIFF("n", Cdate(1/1/1921), nlyj) 
    nianx = ((snian - 3 * 1) % (60 * 1));
    if (nianx == 0) {
        nianx = 60;
    }
    var ye = createMultiDimArray('2');
    var yue = createMultiDimArray('2');
    yue[1] = "1" + "/" + "1" + "/" + snian + " " + Mid(t, 1, 5);
    yue[2] = Mid(d, 16, 5) + "/" + snian + " " + Mid(t, 16, 5);
    ye[1] = datevalue(yue[1]);
    ye[2] = datevalue(yue[2]);
    if (datediff("n", CDate(1 / 1 / 1921), nlyj) >= datediff("n", CDate(1 / 1 / 1921), ye[1]) && datediff("n", CDate(1 / 1 / 1921), nlyj) < datediff("n", CDate(1 / 1 / 1921), yue[2])) {
        savethefunction_rvar = nianx - 1;
    } else {
        savethefunction_rvar = nianx;
    }
    return savethefunction_rvar;
}
//计算干序数－－－－－－－－－－－－－－－－－－－－－
function gan(nrizisb) {
    savethefunction_rvar = "";
    if (((nrizisb * 1) % (10 * 1)) == 0) {
        savethefunction_rvar = 10;
    } else {
        savethefunction_rvar = ((nrizisb * 1) % (10 * 1));
    }
    return savethefunction_rvar;
}
//计算地支序数----------------------------------
function zhi(nrizisc) {
    savethefunction_rvar = "";
    if (((nrizisc * 1) % (12 * 1)) == 0) {
        savethefunction_rvar = 12;
    } else {
        savethefunction_rvar = ((nrizisc * 1) % (12 * 1));
    }
    return savethefunction_rvar;
}

//计算月干支函数－－－－－－－－－－－－－－－－－yueganzi
function yueganzi(snianb, nlyjb, ngzb, shunni, d, t, u) {
    savethefunction_rvar = "";
    var yst = createMultiDimArray('16');
    yst[1] = datevalue("1/1/" + snianb + " " + "00:00"); //"大雪
    yst[2] = datevalue(Mid(d, 6, 5) + "/" + snianb + " " + Mid(t, 6, 5));
    yst[3] = datevalue(Mid(d, 16, 5) + "/" + snianb + " " + Mid(t, 16, 5));
    yst[4] = datevalue(Mid(d, 26, 5) + "/" + snianb + " " + Mid(t, 26, 5));
    yst[5] = datevalue(Mid(d, 36, 5) + "/" + snianb + " " + Mid(t, 36, 5));
    yst[6] = datevalue(Mid(d, 46, 5) + "/" + snianb + " " + Mid(t, 46, 5));
    yst[7] = datevalue(Mid(d, 56, 5) + "/" + snianb + " " + Mid(t, 56, 5));
    yst[8] = datevalue(Mid(d, 66, 5) + "/" + snianb + " " + Mid(t, 66, 5));
    yst[9] = datevalue(Mid(d, 76, 5) + "/" + snianb + " " + Mid(t, 76, 5));
    yst[10] = datevalue(Mid(d, 86, 5) + "/" + snianb + " " + Mid(t, 86, 5));
    yst[11] = datevalue(Mid(d, 96, 5) + "/" + snianb + " " + Mid(t, 96, 5));
    yst[12] = datevalue(Mid(d, 106, 5) + "/" + snianb + " " + Mid(t, 106, 5));
    yst[13] = datevalue(Mid(d, 116, 5) + "/" + snianb + " " + Mid(t, 116, 5));
    yst[14] = datevalue("1/1/" + CStr(Math.floor(snianb) + 1) + " " + "00:00"); //"大雪
    yst[15] = datevalue(Mid(nstr(Math.floor(snianb) - 1), 116, 5) + "/" + CStr(Math.floor(snianb) - 1) + " " + Mid(tnstr(Math.floor(snianb) - 1), 116, 5));
    yst[16] = datevalue(Mid(nstr(Math.floor(snianb) + 1), 6, 5) + "/" + CStr(Math.floor(snianb) + 1) + " " + Mid(tnstr(Math.floor(snianb) + 1), 6, 5));
    //------------------------------------------DATEDIFF("n", Cdate(1/1/1921), nlyjb) 
    var ddf;
    ddf = datediff("n", CDate(1 / 1 / 1921), nlyjb);
    var yz;
    var nlyxs, i;
    if (ddf >= datediff("n", CDate(1 / 1 / 1921), yst[3]) + Math.floor(Mid(t, 16, 2)) * 60 + Math.floor(Mid(t, 19, 2)) && ddf < datediff("n", CDate(1 / 1 / 1921), yst[4]) + Math.floor(Mid(t, 26, 2)) * 60 + Math.floor(Mid(t, 29, 2))) {
        yz = "寅";
        nlyxs = 1;
        i = 3;
    } else if (ddf >= datediff("n", CDate(1 / 1 / 1921), yst[4]) + Math.floor(Mid(t, 26, 2)) * 60 + Math.floor(Mid(t, 29, 2)) && ddf < datediff("n", CDate(1 / 1 / 1921), yst[5]) + Math.floor(Mid(t, 36, 2)) * 60 + Math.floor(Mid(t, 39, 2))) {
        yz = "卯";
        nlyxs = 2;
        i = 4;
    } else if (ddf >= datediff("n", CDate(1 / 1 / 1921), yst[5]) + Math.floor(Mid(t, 36, 2)) * 60 + Math.floor(Mid(t, 39, 2)) && ddf < datediff("n", CDate(1 / 1 / 1921), yst[6]) + Math.floor(Mid(t, 46, 2)) * 60 + Math.floor(Mid(t, 49, 2))) {
        yz = "辰";
        nlyxs = 3;
        i = 5;
    } else if (ddf >= datediff("n", CDate(1 / 1 / 1921), yst[6]) + Math.floor(Mid(t, 46, 2)) * 60 + Math.floor(Mid(t, 49, 2)) && ddf < datediff("n", CDate(1 / 1 / 1921), yst[7]) + Math.floor(Mid(t, 56, 2)) * 60 + Math.floor(Mid(t, 59, 2))) {
        yz = "巳";
        nlyxs = 4;
        i = 6;
    } else if (ddf >= datediff("n", CDate(1 / 1 / 1921), yst[7]) + Math.floor(Mid(t, 56, 2)) * 60 + Math.floor(Mid(t, 59, 2)) && ddf < datediff("n", CDate(1 / 1 / 1921), yst[8]) + Math.floor(Mid(t, 66, 2)) * 60 + Math.floor(Mid(t, 69, 2))) {
        yz = "午";
        nlyxs = 5;
        i = 7;
    } else if (ddf >= datediff("n", CDate(1 / 1 / 1921), yst[8]) + Math.floor(Mid(t, 66, 2)) * 60 + Math.floor(Mid(t, 69, 2)) && ddf < datediff("n", CDate(1 / 1 / 1921), yst[9]) + Math.floor(Mid(t, 76, 2)) * 60 + Math.floor(Mid(t, 79, 2))) {
        yz = "未";
        nlyxs = 6;
        i = 8;
    } else if (ddf >= datediff("n", CDate(1 / 1 / 1921), yst[9]) + Math.floor(Mid(t, 76, 2)) * 60 + Math.floor(Mid(t, 79, 2)) && ddf < datediff("n", CDate(1 / 1 / 1921), yst[10]) + Math.floor(Mid(t, 86, 2)) * 60 + Math.floor(Mid(t, 89, 2))) {
        yz = "申";
        nlyxs = 7;
        i = 9;
    } else if (ddf >= datediff("n", CDate(1 / 1 / 1921), yst[10]) + Math.floor(Mid(t, 86, 2)) * 60 + Math.floor(Mid(t, 89, 2)) && ddf < datediff("n", CDate(1 / 1 / 1921), yst[11]) + Math.floor(Mid(t, 96, 2)) * 60 + Math.floor(Mid(t, 99, 2))) {
        yz = "酉";
        nlyxs = 8;
        i = 10;
    } else if (ddf >= datediff("n", CDate(1 / 1 / 1921), yst[11]) + Math.floor(Mid(t, 96, 2)) * 60 + Math.floor(Mid(t, 99, 2)) && ddf < datediff("n", CDate(1 / 1 / 1921), yst[12]) + Math.floor(Mid(t, 106, 2)) * 60 + Math.floor(Mid(t, 109, 2))) {
        yz = "戌";
        nlyxs = 9;
        i = 11;
    } else if (ddf >= datediff("n", CDate(1 / 1 / 1921), yst[12]) + Math.floor(Mid(t, 106, 2)) * 60 + Math.floor(Mid(t, 109, 2)) && ddf < datediff("n", CDate(1 / 1 / 1921), yst[13]) + Math.floor(Mid(t, 116, 2)) * 60 + Math.floor(Mid(t, 119, 2))) {
        yz = "亥";
        nlyxs = 10;
        i = 12;
    } else if (ddf >= datediff("n", CDate(1 / 1 / 1921), yst[13]) + Math.floor(Mid(t, 116, 2)) * 60 + Math.floor(Mid(t, 119, 2)) && ddf <= datediff("n", CDate(1 / 1 / 1921), yst[14])) {
        yz = "子";
        nlyxs = 11;
        i = 13;
    } else if (ddf >= datediff("n", CDate(1 / 1 / 1921), yst[1]) && ddf < datediff("n", CDate(1 / 1 / 1921), yst[2]) + Math.floor(Mid(t, 16, 2)) * 60 + Math.floor(Mid(t, 19, 2))) {
        yz = "子";
        nlyxs = 11;
        i = 15;
    } else {
        yz = "丑";
        nlyxs = 12;
        i = 2;
    }
    //------------------------------------------------------------------
    //------------------------------------------------------------------
    var jieqi;
    if (shunni == "顺") {
        if (i == 15) {
            i = 1;
        }
        if (i == 13) {
            i = 15;
        }
        jieqi = datediff("h", nlyjb, yst[i + 1]);
    } else {
        if (i == 15) {
            i = 15;
        }
        jieqi = datediff("h", yst[i], nlyjb);
    }
    //------------------------------------------------------------------
    var ng;
    var ygjs;
    var nln;
    var ngx;
    ng = ngzb;
    if (ng == "甲" || ng == "己") {
        ygjs = 0;
    }
    if (ng == "乙" || ng == "庚") {
        ygjs = 2;
    }
    if (ng == "丙" || ng == "辛") {
        ygjs = 4;
    }
    if (ng == "丁" || ng == "壬") {
        ygjs = 6;
    }
    if (ng == "戊" || ng == "癸") {
        ygjs = -2;
    }
    if (nlyxs + 2 + ygjs <= 10) {
        nln = nlyxs + 2 + ygjs;
    } else {
        nln = (nlyxs + 2 + ygjs) - 10;
    }
    switch (nln) {
    case 1:
        ngx = "甲";
        break;
    case 2:
        ngx = "乙";
        break;
    case 3:
        ngx = "丙";
        break;
    case 4:
        ngx = "丁";
        break;
    case 5:
        ngx = "戊";
        break;
    case 6:
        ngx = "己";
        break;
    case 7:
        ngx = "庚";
        break;
    case 8:
        ngx = "辛";
        break;
    case 9:
        ngx = "壬";
        break;
    case 10:
        ngx = "癸";
    }
    if (u == 1) {
        savethefunction_rvar = ngx + yz;
    } else {
        savethefunction_rvar = CStr(jieqi);
    }
    return savethefunction_rvar;
}

//节气数据============================================================
function nstr(nian) {
    savethefunction_rvar = "";
    switch (nian) {
    case 1924:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0807/2308/0808/2409/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1925:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0807/2308/0808/2409/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1926:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2308/0808/2409/0809/2410/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1927:
        savethefunction_rvar = "01/0101/0601/2102/0502/1903/0603/2104/0604/2105/0605/2206/0706/2207/0807/2408/0808/2409/0909/2410/0910/2411/0811/2312/0812/2301/01";
        break;
    case 1928:
        savethefunction_rvar = "01/0101/0601/2102/0502/2003/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1929:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1930:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2308/0808/2409/0809/2410/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1931:
        savethefunction_rvar = "01/0101/0601/2102/0502/1903/0603/2104/0604/2105/0605/2206/0706/2207/0807/2408/0808/2409/0809/2410/0910/2411/0811/2312/0812/2301/01";
        break;
    case 1932:
        savethefunction_rvar = "01/0101/0601/2102/0502/2003/0603/2104/0504/2005/0605/2106/0606/2107/0707/2308/0808/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1933:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1934:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2308/0808/2409/0809/2410/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1935:
        savethefunction_rvar = "01/0101/0601/2102/0502/1903/0603/2104/0604/2105/0605/2206/0606/2207/0807/2408/0808/2409/0809/2410/0910/2411/0811/2312/0812/2301/01";
        break;
    case 1936:
        savethefunction_rvar = "01/0101/0601/2102/0502/2003/0603/2104/0504/2005/0605/2106/0606/2107/0707/2308/0808/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1937:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1938:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2308/0808/2409/0809/2410/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1939:
        savethefunction_rvar = "01/0101/0601/2102/0502/1903/0603/2104/0604/2105/0605/2206/0606/2207/0807/2408/0808/2409/0809/2410/0910/2411/0811/2312/0812/2301/01";
        break;
    case 1940:
        savethefunction_rvar = "01/0101/0601/2102/0502/2003/0603/2104/0504/2005/0605/2106/0606/2107/0707/2308/0808/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1941:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1942:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2308/0808/2409/0809/2410/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1943:
        savethefunction_rvar = "01/0101/0601/2102/0502/1903/0603/2104/0604/2105/0605/2206/0606/2207/0807/2408/0808/2409/0809/2410/0910/2411/0811/2312/0812/2301/01";
        break;
    case 1944:
        savethefunction_rvar = "01/0101/0601/2102/0502/2003/0603/2104/0504/2005/0505/2106/0606/2107/0707/2308/0808/2309/0809/2310/0810/0811/0711/2212/0712/2201/01";
        break;
    case 1945:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0810/2411/0811/2212/0712/2201/01";
        break;
    case 1946:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2308/0808/2409/0809/2310/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1947:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2408/0808/2409/0809/2410/0910/2411/0811/2312/0812/2301/01";
        break;
    case 1948:
        savethefunction_rvar = "01/0101/0601/2102/0502/2003/0503/2104/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1949:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0810/2411/0811/2212/0712/2201/01";
        break;
    case 1950:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2105/0605/2106/0606/2207/0807/2308/0808/2409/0809/2310/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1951:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2408/0808/2409/0809/2410/0910/2411/0811/2312/0812/2301/01";
        break;
    case 1952:
        savethefunction_rvar = "01/0101/0601/2102/0502/2003/0503/2104/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1953:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0810/2411/0811/2212/0712/2201/01";
        break;
    case 1954:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0807/2308/0808/2409/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1955:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2308/0808/2409/0809/2410/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1956:
        savethefunction_rvar = "01/0101/0601/2102/0502/2003/0503/2004/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1957:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0810/2411/0811/2212/0712/2201/01";
        break;
    case 1958:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1959:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2308/0808/2409/0809/2410/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1960:
        savethefunction_rvar = "01/0101/0601/2102/0502/1903/0503/2004/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1961:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2107/0707/2308/0808/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1962:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1963:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2308/0808/2409/0809/2410/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1964:
        savethefunction_rvar = "01/0101/0601/2102/0502/1903/0503/2004/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1965:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2107/0707/2308/0808/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1966:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1967:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2308/0808/2409/0809/2410/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1968:
        savethefunction_rvar = "01/0101/0601/2102/0502/1903/0503/2004/0504/2005/0505/2106/0506/2107/0707/2308/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1969:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2107/0707/2308/0808/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1970:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1971:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2308/0808/2409/0809/2410/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1972:
        savethefunction_rvar = "01/0101/0601/2102/0502/1903/0503/2004/0504/2005/0505/2106/0506/2107/0707/2308/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1973:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0505/2106/0606/2107/0707/2308/0808/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1974:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1975:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2206/0606/2207/0807/2308/0808/2409/0809/2310/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1976:
        savethefunction_rvar = "01/0101/0601/2102/0502/1903/0503/2004/0404/2005/0505/2106/0506/2107/0707/2308/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1977:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1978:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0810/2411/0811/2312/0712/2201/01";
        break;
    case 1979:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0603/2104/0504/2105/0605/2106/0606/2207/0807/2308/0808/2409/0809/2310/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1980:
        savethefunction_rvar = "01/0101/0601/2102/0502/1903/0503/2004/0404/2005/0505/2106/0506/2107/0707/2308/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1981:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1982:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0810/2411/0811/2212/0712/2201/01";
        break;
    case 1983:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0807/2308/0808/2409/0809/2310/0910/2411/0811/2312/0812/2201/01";
        break;
    case 1984:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0503/2004/0404/2005/0505/2106/0506/2107/0707/2208/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1985:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0503/2104/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1986:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0810/2411/0811/2212/0712/2201/01";
        break;
    case 1987:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0807/2308/0808/2409/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1988:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0503/2004/0404/2005/0505/2106/0506/2107/0707/2208/0708/2309/0709/2310/0810/2311/0711/2212/0712/2101/01";
        break;
    case 1989:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0503/2004/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1990:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0810/2411/0811/2212/0712/2201/01";
        break;
    case 1991:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1992:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0503/2004/0404/2005/0505/2106/0506/2107/0707/2208/0708/2309/0709/2310/0810/2311/0711/2212/0712/2101/01";
        break;
    case 1993:
        savethefunction_rvar = "01/0101/0501/2002/0402/1803/0503/2004/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1994:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2107/0707/2308/0808/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1995:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 1996:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0503/2004/0404/2005/0505/2106/0506/2107/0707/2208/0708/2309/0709/2310/0810/2311/0711/2212/0712/2101/01";
        break;
    case 1997:
        savethefunction_rvar = "01/0101/0501/2002/0402/1803/0503/2004/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1998:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2107/0707/2308/0808/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 1999:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 2000:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0503/2104/0404/2005/0505/2106/0506/2107/0707/2308/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 2001:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0503/2104/0504/2005/0505/2106/0506/2107/0707/2308/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 2002:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2107/0707/2308/0808/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 2003:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 2004:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0503/2004/0404/2005/0505/2106/0506/2107/0707/2208/0708/2309/0709/2310/0810/2311/0711/2212/0712/2101/01";
        break;
    case 2005:
        savethefunction_rvar = "01/0101/0501/2002/0402/1803/0503/2004/0504/2005/0505/2106/0506/2107/0707/2308/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 2006:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2107/0707/2308/0808/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 2007:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 2008:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0503/2004/0404/2005/0505/2106/0506/2107/0707/2208/0708/2309/0709/2310/0810/2311/0711/2212/0712/2101/01";
        break;
    case 2009:
        savethefunction_rvar = "01/0101/0501/2002/0402/1803/0503/2004/0504/2005/0505/2106/0506/2107/0707/2308/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 2010:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 2011:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0810/2411/0811/2312/0712/2201/01";
        break;
    case 2012:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0503/2004/0404/1005/0505/2006/0506/2107/0707/2208/0708/2309/0709/2310/0810/2311/0711/2212/0712/2101/01";
        break;
    case 2013:
        savethefunction_rvar = "01/0101/0501/2002/0402/1803/0503/2004/0404/2005/0505/2106/0506/2107/0707/2308/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 2014:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 2015:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0910/2411/0811/2312/0712/2201/01";
        break;
    case 2016:
        savethefunction_rvar = "01/0101/0601/2102/0402/1903/0503/2004/0404/1905/0505/2006/0506/2107/0707/2208/0708/2309/0709/2210/0810/2311/0711/2212/0712/2101/01";
        break;
    case 2017:
        savethefunction_rvar = "01/0101/0501/2002/0302/1803/0503/2004/0404/2005/0505/2106/0506/2107/0707/2208/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 2018:
        savethefunction_rvar = "01/0101/0501/2202/0402/1903/0503/2104/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 2019:
        savethefunction_rvar = "01/0101/0601/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2207/0707/2308/0808/2309/0809/2310/0810/2411/0811/2312/0712/2201/01";
        break;
    case 2020:
        savethefunction_rvar = "01/0101/0701/2002/0402/0903/0503/2004/0404/1905/0505/2006/0506/2107/0607/2208/0708/2309/0709/2210/0810/2311/0711/2212/0712/2101/01";
        break;
    case 2021:
        savethefunction_rvar = "01/0101/0501/2002/0302/1803/0503/2004/0404/2005/0505/2106/0506/2107/0707/2208/0708/2309/0709/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 2022:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0503/2004/0504/2005/0505/2106/0606/2107/0707/2308/0708/2309/0809/2310/0810/2311/0711/2212/0712/2201/01";
        break;
    case 2023:
        savethefunction_rvar = "01/0101/0501/2002/0402/1903/0603/2104/0504/2005/0605/2106/0606/2107/0707/2308/0808/2309/0809/2310/0810/2411/0811/2212/0712/2201/01";
        break;
    case 2024:
        savethefunction_rvar = "01/0101/0601/1902/0402/2003/0503/1904/0404/2005/0505/2106/0506/2207/0607/2208/0807/2209/0709/2310/0810/2211/0711/2112/0612/2001/01";
        break;
    case 2025:
        savethefunction_rvar = "01/0101/0501/1802/0302/2003/0503/2004/0404/2105/0505/2106/0506/2207/0707/2308/0807/2309/0709/2310/0810/2211/0711/2112/0712/2001/01";
        break;
    case 2026:
        savethefunction_rvar = "01/0101/0501/1802/0402/2003/0503/2004/0504/2105/0505/2106/0506/2307/0707/2308/0708/2209/0709/2310/0810/2211/0711/2212/0712/2001/01";    
        break;
    case 2027:
            savethefunction_rvar = "01/0101/0501/1902/0402/2103/0603/2004/0504/2105/0605/2106/0606/2307/0707/2308/0808/2309/0809/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2028:
            savethefunction_rvar = "01/0101/0601/1902/0402/2003/0503/1904/0404/2005/0505/2106/0506/2207/0607/2208/0708/2209/0709/2310/0810/2211/0711/2112/0612/2001/01";
            break;
    case 2029:
            savethefunction_rvar = "01/0101/0501/1802/0302/2003/0503/2004/0404/2105/0505/2106/0506/2207/0707/2308/0708/2309/0709/2310/0810/2211/0711/2112/0712/2001/01";
            break;
    case 2030:
            savethefunction_rvar = "01/0101/0501/1802/0402/2003/0503/2004/0504/2105/0505/2106/0506/2307/0707/2308/0708/2309/0709/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2031:
            savethefunction_rvar = "01/0101/0501/1902/0402/2103/0603/2004/0504/2105/0605/2106/0606/2307/0707/2308/0808/2309/0809/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2032:
            savethefunction_rvar = "01/0101/0601/1902/0402/2003/0503/1904/0404/2005/0505/2106/0506/2207/0607/2208/0708/2209/0709/2310/0810/2211/0711/2112/0612/2001/01";
            break;
    case 2033:
            savethefunction_rvar = "01/0101/0501/1802/0302/2003/0503/2004/0404/2105/0505/2106/0506/2207/0707/2308/0708/2309/0709/2310/0810/2211/0711/2112/0712/2001/01";
            break;
    case 2034:
            savethefunction_rvar = "01/0101/0501/1802/0402/2003/0503/2004/0504/2105/0505/2106/0506/2307/0707/2308/0708/2309/0709/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2035:
            savethefunction_rvar = "01/0101/0501/1902/0402/2103/0603/2004/0504/2105/0505/2106/0506/2307/0707/2308/0708/2309/0809/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2036:
            savethefunction_rvar = "01/0101/0501/1902/0402/2003/0503/1904/0404/2005/0505/2106/0506/2207/0607/2208/0708/2209/0709/2310/0810/2211/0711/2112/0712/2001/01";
            break;
    case 2037:
            savethefunction_rvar = "01/0101/0501/1802/0302/2003/0503/2004/0504/2105/0505/2106/0506/2307/0707/2308/0708/2309/0809/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2038:
            savethefunction_rvar = "01/0101/0501/1802/0402/2003/0503/2004/0504/2105/0505/2106/0506/2307/0707/2308/0708/2309/0709/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2039:
            savethefunction_rvar = "01/0101/0501/1902/0402/2103/0603/2004/0504/2105/0505/2106/0606/2307/0707/2308/0708/2309/0809/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2040:
            savethefunction_rvar = "01/0101/0601/1902/0402/2003/0503/1904/0404/2005/0505/2106/0506/2207/0607/2208/0708/2209/0709/2310/0810/2211/0711/2112/0612/2001/01";
            break;
    case 2041:
            savethefunction_rvar = "01/0101/0501/1802/0402/2003/0503/2004/0404/2005/0505/2106/0506/2207/0707/2308/0708/2209/0709/2310/0810/2211/0711/2112/0712/2001/01";
            break;
    case 2042:
            savethefunction_rvar = "01/0101/0501/1802/0402/2003/0503/2004/0404/2105/0505/2106/0506/2307/0707/2308/0708/2309/0709/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2043:
            savethefunction_rvar = "01/0101/0501/1902/0402/2103/0603/2004/0504/2105/0505/2106/0606/2307/0707/2308/0708/2309/0809/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2044:
            savethefunction_rvar = "01/0101/0601/1902/0402/2003/0503/1904/0404/2005/0505/2106/0506/2207/0607/2208/0708/2209/0709/2310/0710/2211/0711/2112/0612/2001/01";
            break;
    case 2045:
            savethefunction_rvar = "01/0101/0501/1802/0302/2003/0503/1904/0404/2005/0505/2106/0506/2207/0707/2308/0708/2209/0709/2310/0810/2211/0711/2112/0712/2001/01";
            break;
    case 2046:
            savethefunction_rvar = "01/0101/0501/1802/0402/2003/0503/2004/0404/2105/0505/2106/0506/2207/0707/2308/0708/2309/0709/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2047:
            savethefunction_rvar = "01/0101/0501/1902/0402/2103/0603/2004/0504/2105/0505/2106/0606/2307/0707/2308/0708/2309/0809/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2048:
            savethefunction_rvar = "01/0101/0601/1902/0402/2003/0503/1904/0404/2005/0505/2006/0506/2207/0607/2208/0708/2209/0709/2310/0710/2111/0711/2112/0612/2001/01";
            break;
    case 2049:
            savethefunction_rvar = "01/0101/0501/1802/0302/2003/0503/1904/0404/2005/0505/2106/0506/2207/0607/2208/0708/2209/0709/2310/0810/2211/0711/2112/0612/1901/01";
            break;
    case 2050:
            savethefunction_rvar = "01/0101/0501/1802/0302/2003/0503/2004/0404/2105/0505/2106/0506/2207/0607/2308/0708/2309/0709/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2051:
            savethefunction_rvar = "01/0101/0501/1902/0402/2003/0503/2004/0504/2105/0505/2106/0606/2307/0707/2308/0708/2309/0709/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2052:
            savethefunction_rvar = "01/0101/0501/1902/0402/2003/0503/1904/0404/2005/0505/2006/0506/2207/0607/2208/0708/2209/0709/2310/0710/2111/0711/2112/0612/2001/01";
            break;
    case 2053:
            savethefunction_rvar = "01/0101/0501/1802/0302/2003/0503/1904/0404/2005/0505/2106/0506/2207/0607/2208/0708/2209/0709/2310/0810/2211/0711/2112/0712/1901/01";
            break;
    case 2054:
            savethefunction_rvar = "01/0101/0501/1802/0302/2003/0503/2004/0404/2105/0505/2106/0506/2207/0707/2308/0708/2309/0709/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2055:
            savethefunction_rvar = "01/0101/0501/1902/0402/2003/0503/2004/0504/2105/0505/2106/0506/2307/0707/2308/0708/2309/0709/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2056:
            savethefunction_rvar = "01/0101/0501/1902/0402/2003/0503/1904/0404/2005/0505/2006/0506/2207/0607/2208/0708/2209/0709/2310/0710/2111/0711/2112/0612/2001/01";
            break;
    case 2057:
            savethefunction_rvar = "01/0101/0501/1802/0302/2003/0503/1904/0404/2005/0505/2106/0506/2207/0607/2208/0708/2209/0709/2310/0810/2211/0711/2112/0612/1901/01";
            break;
    case 2058:
            savethefunction_rvar = "01/0101/0501/1802/0302/2003/0503/2004/0404/2105/0505/2106/0506/2207/0707/2308/0708/2309/0709/2310/0810/2211/0711/2112/0612/2001/01";
            break;
    case 2059:
            savethefunction_rvar = "01/0101/0501/1902/0402/2003/0503/2004/0504/2105/0505/2006/0506/2307/0707/2308/0708/2309/0709/2310/0810/2211/0711/2212/0712/2001/01";
            break;
    case 2060:
            savethefunction_rvar = "01/0101/0501/1902/0402/2003/0503/1904/0404/2005/0505/2006/0506/2207/0607/2208/0708/2209/0709/2310/0710/2111/0611/2112/0612/2001/01";
            break;
    }
    return savethefunction_rvar;
}

function tnstr(nian) {
    savethefunction_rvar = "";
    switch (nian) {
    case 1924:
        savethefunction_rvar = "00:0003:5421:2115:3711:4310:0011:1315:2322:5209:1822:3313:5706:5000:2517:4510:0800:3312:4021:4403:4806:3206:2703:3622:5316:3700:00";
        break;
    case 1925:
        savethefunction_rvar = "00:0003:5421:2115:3711:4310:0011:1315:2322:5209:1822:3313:5706:5000:2517:4510:0800:3312:4021:4403:4806:3206:2703:3622:5316:3700:00";
        break;
    case 1926:
        savethefunction_rvar = "00:0009:5503:1321:3917:3516:0017:0221:1904:3715:0904:1519:4212:3006:0623:2515:4506:1418:1603:2709:2512:1912:0809:2804:3922:3400:00";
        break;
    case 1927:
        savethefunction_rvar = "00:0015:4509:1203:3123:3521:5122:5903:0710:3220:5410:0801:2518:2311:5005:1721:3212:0600:0609:1715:1618:0717:5715:1410:2704:1900:00";
        break;
    case 1928:
        savethefunction_rvar = "00:0021:3214:5709:1705:2003:3804:4508:5516:1702:4415:5307:1800:0717:4511:0303:2817:5406:0215:0621:1123:5523:5021:1016:1810:0400:00";
        break;
    case 1929:
        savethefunction_rvar = "00:0003:2320:4315:0911:0709:3210:3514:5222:1108:4121:4813:1106:0123:3216:5409:0923:4211:4020:5302:4805:4205:2802:4921:5715:5300:00";
        break;
    case 1930:
        savethefunction_rvar = "00:0009:0302:3320:5217:0015:1716:3020:3804:0614:2803:4218:5811:5305:2022:4214:5805:2717:2902:3608:3811:2611:2108:3503:5121:4000:00";
        break;
    case 1931:
        savethefunction_rvar = "00:0014:5608:1802:4122:4121:0322:0702:2109:4020:1009:1600:4217:2811:0604:2220:4511:1123:1808:2414:2717:1617:1014:2509:4103:3000:00";
        break;
    case 1932:
        savethefunction_rvar = "00:0020:4614:0708:3004:2902:5003:5408:0715:2801:5515:0706:2823:2316:5310:1802:3217:0605:0314:1620:1023:0422:5020:1115:1909:1500:00";
        break;
    case 1933:
        savethefunction_rvar = "00:0002:2419:5314:1010:1708:3209:4413:5121:1907:4220:5712:1805:1222:4516:0608:2622:5310:5820:0102:0804:4904:4401:5521:1214:5800:00";
        break;
    case 1934:
        savethefunction_rvar = "00:0008:1701:3720:0416:0214:2715:2819:4403:0113:3102:3518:0210:4804:2521:4414:0404:3316:3701:4607:4510:3710:2707:4502:5720:5000:00";
        break;
    case 1935:
        savethefunction_rvar = "00:0014:0307:2901:4921:5220:1121:1801:2708:5019:1208:2523:4216:3810:0603:3319:4810:2422:2507:3913:3616:3016:1813:3608:4502:3700:00";
        break;
    case 1936:
        savethefunction_rvar = "00:0019:4713:1307:3003:3401:5002:5807:0714:3100:5714:0805:3122:2215:5909:1801:4316:1104:2113:2619:3322:1922:1519:2614:4308:2700:00";
        break;
    case 1937:
        savethefunction_rvar = "00:0001:4419:0113:2609:2107:4508:4613:0220:2006:5119:5711:2304:1221:4615:0707:2621:5810:0019:1301:1104:0703:5601:1720:2714:2200:00";
        break;
    case 1938:
        savethefunction_rvar = "00:0007:3200:5919:1515:2013:3414:4318:4902:1512:3601:5117:0710:0403:3220:5713:1303:4615:4901:0007:0209:5409:4907:0702:2320:1400:00";
        break;
    case 1939:
        savethefunction_rvar = "00:0013:2806:5101:1121:1019:2720:2900:3807:5518:2107:2722:5215:4009:1902:3719:0409:3221:4206:5012:5715:4615:4012:5908:1802:0600:00";
        break;
    case 1940:
        savethefunction_rvar = "00:0019:2412:4407:0803:0401:2402:2406:3513:5100:1613:2304:4421:3715:0808:3500:5215:2903:3012:4618:4321:4021:2718:4913:5817:5500:00";
        break;
    case 1941:
        savethefunction_rvar = "00:0001:0418:3412:5008:5707:1008:2112:2519:5106:1019:2310:4003:3421:0314:2706:4621:2109:2418:3300:3903:2803:2500:3819:5713:4500:00";
        break;
    case 1942:
        savethefunction_rvar = "00:0007:0300:2418:4914:4713:1014:1118:2401:4012:0701:0916:3709:1702:5220:0812:3102:5915:0700:1706:2209:1609:1206:3101:4719:4000:00";
        break;
    case 1943:
        savethefunction_rvar = "00:0012:5506:1900:4120:4118:5920:0300:1207:3217:5407:0322:1915:1308:3902:0518:1908:5520:5606:1212:1115:0914:5912:2207:3301:3000:00";
        break;
    case 1944:
        savethefunction_rvar = "00:0018:4012:0806:2302:2800:4101:4905:5413:1823:4012:5104:1121:0314:3707:5600:1914:4702:5612:0218:0918:0920:5518:0813:2807:1500:00";
        break;
    case 1945:
        savethefunction_rvar = "00:0000:3517:5421:2008:1506:3807:3811:5219:0705:3718:4110:0602:5220:2713:4606:0620:3608:3917:5023:5002:4402:3523:5619:0813:0400:00";
        break;
    case 1946:
        savethefunction_rvar = "00:0006:1723:4518:0514:0912:2513:3317:3901:0211:2200:3415:4908:4502:1119:3711:5202:2714:2823:4105:4208:3508:2805:4701:0118:5400:00";
        break;
    case 1947:
        savethefunction_rvar = "00:0012:1105:3523:5519:5518:1219:1523:2306:4217:0506:1321:3314:2407:5601:1917:3908:1120:1705:2811:3214:2414:1911:3706:5300:4500:00";
        break;
    case 1948:
        savethefunction_rvar = "00:0018:0111:1905:4301:3723:5800:5705:1012:2522:5311:5803:2120:1113:4407:0823:2714:0302:0611:2217:2120:1920:0717:3012:3806:3400:00";
        break;
    case 1949:
        savethefunction_rvar = "00:0023:4217:0911:2307:2805:4006:4910:5218:1804:3717:5209:0702:0319:3212:5705:1619:4907:5517:0623:1202:0402:0023:1718:3412:2400:00";
        break;
    case 1950:
        savethefunction_rvar = "00:0005:3923:0017:2113:1811:3612:3616:4500:0010:2523:2814:5207:3701:1418:3010:5601:2413:3422:4404:5207:4507:4405:0300:2218:1400:00";
        break;
    case 1951:
        savethefunction_rvar = "00:0011:3104:5323:1419:1017:2718:2622:3305:4916:1005:1620:3313:2506:5400:2116:3807:1719:1904:3810:3713:3713:2710:5206:0300:0100:00";
        break;
    case 1952:
        savethefunction_rvar = "00:0017:1010:3904:5400:5723:0800:1404:1611:3721:5411:0402:2119:1312:4506:0822:3213:0301:1410:2416:3319:2319:2216:3611:5605:4400:00";
        break;
    case 1953:
        savethefunction_rvar = "00:0023:0316:2210:4606:4205:0306:0110:1317:2603:5316:5408:1701:0018:3611:5304:1518:4606:5416:0722:1101:0701:0222:2317:3811:3200:00";
        break;
    case 1954:
        savethefunction_rvar = "00:0004:4622:1216:3112:3310:4911:5416:0023:2009:3922:4814:0206:5500:2017:4510:0000:3712:3921:5603:5806:5706:5104:1523:2917:2500:00";
        break;
    case 1955:
        savethefunction_rvar = "00:0010:3604:0222:1818:1916:3217:3621:3904:5815:1804:5219:4412:3206:0723:2515:5006:2018:3203:4209:5312:4412:4610:0205:2323:1200:00";
        break;
    case 1956:
        savethefunction_rvar = "00:0016:3109:4904:1300:0522:2523:2103:3210:4421:1110:1301:3618:2411:5905:2121:4112:1500:2009:3615:3718:3518:2715:5111:0305:0000:00";
        break;
    case 1957:
        savethefunction_rvar = "00:0022:1115:3909:5505:5804:1105:1709:1916:4202:5916:1107:2500:2117:4911:1503:3318:0806:1315:2721:3100:2500:2121:4016:5710:4900:00";
        break;
    case 1958:
        savethefunction_rvar = "00:0004:0521:2915:5011:4910:0611:0615:1322:2808:5021:5213:1305:5823:3416:5109:1823:4712:0021:1003:2006:1206:1303:3022:5016:4000:00";
        break;
    case 1959:
        savethefunction_rvar = "00:0009:5903:2021:4317:3815:5716:5521:0404:1714:3903:4319:0111:5105:2122:4615:0505:4417:4903:0909:1112:1212:0309:2804:3822:3500:00";
        break;
    case 1960:
        savethefunction_rvar = "00:0015:4309:1003:2323:2621:3622:4302:4410:0620:2309:3400:4917:4211:1304:3821:0011:3523:4608:5915:0918:0218:0215:1810:3804:2600:00";
        break;
    case 1961:
        savethefunction_rvar = "00:0021:4315:0109:2305:1703:3504:3208:4215:5502:2115:2206:4623:3017:0710:2402:4917:1905:2914:4320:5123:4723:4621:0816:2610:2000:00";
        break;
    case 1962:
        savethefunction_rvar = "00:0003:3520:5815:1811:1509:3010:3014:3421:5108:1021:1712:3105:2422:5116:1808:3423:1311:1620:3502:3805:4005:3503:0322:1716:1500:00";
        break;
    case 1963:
        savethefunction_rvar = "00:0009:2702:5421:0817:0915:1716:2020:1903:3613:5202:5818:1511:0404:3821:5914:2604:5817:1202:2408:3611:2911:3208:5004:1322:0200:00";
        break;
    case 1964:
        savethefunction_rvar = "00:0015:2208:4103:0522:5721:1622:1002:1809:2719:5108:5000:1216:5710:3203:5320:1610:5123:0008:1714:2217:2117:1514:3909:5303:5000:00";
        break;
    case 1965:
        savethefunction_rvar = "00:0021:0214:2908:4604:4803:0104:0508:0715:2601:4214:5006:0222:5616:2209:4802:0516:4304:4814:0620:1123:1023:0720:2915:4609:4100:00";
        break;
    case 1966:
        savethefunction_rvar = "00:0002:5520:2014:3810:3808:5109:5313:5721:1207:3120:3211:5004:3422:0715:2307:4922:1810:3219:4301:5704:5104:5602:1421:3815:2800:00";
        break;
    case 1967:
        savethefunction_rvar = "00:0008:4802:0820:3116:2414:4215:3719:4502:5513:1802:1817:3610:2303:5421:1613:3504:1316:1801:3807:4210:4410:3808:0503:1821:1700:00";
        break;
    case 1968:
        savethefunction_rvar = "00:0014:2607:5402:0822:0920:1821:2201:2108:4118:5608:0623:1916:1309:4203:0819:2710:0322:1207:2613:3516:3016:2913:4909:0903:0000:00";
        break;
    case 1969:
        savethefunction_rvar = "00:0020:1713:3807:5903:5502:1103:0807:1514:2700:5013:5005:1221:5515:3208:4801:1415:4303:5613:0719:1722:1122:1219:3114:5108:4400:00";
        break;
    case 1970:
        savethefunction_rvar = "00:0001:5919:2313:4609:4107:5108:5512:5420:1406:2819:3910:5103:4321:1414:3806:5821:3309:4218:5601:0604:0204:0101:2320:4114:3600:00";
        break;
    case 1971:
        savethefunction_rvar = "00:0007:4501:1419:2615:2713:3514:3818:3601:5412:0801:1516:2909:2002:5120:1512:4003:1517:3011:4506:5909:5309:5707:1402:3620:2400:00";
        break;
    case 1972:
        savethefunction_rvar = "00:0013:4307:0001:2021:1219:2820:2211:2907:3818:1607:0022:2215:0608:4302:0318:2909:0321:1506:3312:4215:4215:4013:0308:1902:1300:00";
        break;
    case 1973:
        savethefunction_rvar = "00:0019:2612:4807:0403:0101:1302:1306:1401:3023:4712:5404:0721:0114:2807:5600:1314:5403:0012:2118:2721:3021:2818:5414:1108:0800:00";
        break;
    case 1974:
        savethefunction_rvar = "00:0001:2018:4613:0008:5907:0708:0712:0519:1905:3418:3609:5202:3820:1313:3005:5720:2908:4517:5900:1503:1103:1800:3920:0513:5600:00";
        break;
    case 1975:
        savethefunction_rvar = "00:0007:1800:3618:5914:5013:0713:0718:0201:0711:2700:2415:4208:2702:0019:2211:4502:2414:3323:5506:0209:0609:0306:3101:4619:4600:00";
        break;
    case 1976:
        savethefunction_rvar = "00:0012:5906:2700:4020:4018:4819:5023:4707:0317:1506:2121:3114:2407:5101:1817:3808:1820:2805:4811:5814:5814:5912:2207:4101:3500:00";
        break;
    case 1977:
        savethefunction_rvar = "00:0018:5112:1506:3402:3100:4401:4305:4012:5723:1612:1403:3220:1413:4807:0423:3014:0002:1611:2917:4420:4120:4618:1213:3107:2400:00";
        break;
    case 1978:
        savethefunction_rvar = "00:0000:4418:0412:2708:2106:3807:3411:3918:5005:0918:0909:2302:1019:3713:0005:1819:5708:0317:2623:3102:3702:3400:0519:2013:2100:00";
        break;
    case 1979:
        savethefunction_rvar = "00:0006:3200:0018:1314:1412:2013:2217:1800:3610:4723:5415:0507:5601:2518:4911:1101:4714:0023:1705:3008:2808:3305:5401:1819:1000:00";
        break;
    case 1980:
        savethefunction_rvar = "00:0012:2905:4900:1020:0218:1719:1023:1506:2316:4505:4221:1413:4707:2400:4217:0907:4119:5405:0911:2014:1814:1911:4207:0200:5600:00";
        break;
    case 1981:
        savethefunction_rvar = "00:0018:1311:3705:5601:5200:0500:0305:0512:1922:3511:3902:5319:4513:1206:4022:5713:3801:4311:0617:1020:0320:0917:3612:5206:5100:00";
        break;
    case 1982:
        savethefunction_rvar = "00:0000:0217:1511:4607:4705:5706:5610:5418:0904:2117:2208:3601:2318:5512:1604:4219:1507:3216:4723:0201:5902:0423:2418:4812:3900:00";
        break;
    case 1983:
        savethefunction_rvar = "00:0005:5923:1817:4013:3111:4812:3916:4523:5210:1223:0814:2707:0900:4318:0510:3001:0813:2122:4204:5207:5507:5205:1800:3418:3000:00";
        break;
    case 1984:
        savethefunction_rvar = "00:0011:4205:0623:1919:1717:2518:2522:2305:3815:5104:5820:0913:0206:2923:5816:1807:0019:1004:3310:4313:4613:4611:1106:2800:2300:00";
        break;
    case 1985:
        savethefunction_rvar = "00:0018:3610:5806:1200:5523:1600:1404:1411:4121:4310:4302:0018:4412:1905:3622:0413:3600:5310:0716:2519:2219:2916:5112:1606:0800:00";
        break;
    case 1986:
        savethefunction_rvar = "00:0023:2916:4811:0906:5005:1306:0410:1617:2303:5016:4508:1200:5118:3511:4304:1718:3907:0116:0322:2501:0901:2022:3118:0111:4400:00";
        break;
    case 1987:
        savethefunction_rvar = "00:0005:0922:2216:5012:3910:5911:5216:0323:1109:3722:3313:5906:3900:2217:3210:0400:2812:4821:5204:1206:5807:0704:2023:4717:3300:00";
        break;
    case 1988:
        savethefunction_rvar = "00:0010:5604:1122:3818:2816:4817:4121:5104:5915:2504:2219:4712:2806:1023:2115:5206:1718:3603:4110:0012:4712:5510:0905:3523:2200:00";
        break;
    case 1989:
        savethefunction_rvar = "00:0016:4410:0104:2600:1922:3623:3203:3910:5121:1310:1301:3518:1911:5805:1221:4112:0800:2509:3215:4918:3818:4410:0111:2405:1400:00";
        break;
    case 1990:
        savethefunction_rvar = "00:0022:3315:5210:1506:0904:2505:2209:2816:4103:0216:0307:2400:0917:4711:0203:3017:5806:1415:2221:3800:2800:3321:5017:1311:0300:00";
        break;
    case 1991:
        savethefunction_rvar = "00:0004:2221:4116:0411:5810:1411:1115:1722:3008:5121:5213:1405:5823:3716:5109:2023:4712:0421:1103:2806:1706:2303:3923:0316:5200:00";
        break;
    case 1992:
        savethefunction_rvar = "00:0010:1203:3021:5417:4716:0416:5921:0704:1814:4103:4019:0311:4605:2622:3915:0905:3517:5302:5909:1712:0512:1209:2704:5222:4000:00";
        break;
    case 1993:
        savethefunction_rvar = "00:0016:0109:1803:4323:3521:5322:4802:5610:0720:3009:2900:5217:3511:1504:2820:5911:2423:4308:4815:0717:5418:0215:1610:4204:2900:00";
        break;
    case 1994:
        savethefunction_rvar = "00:0021:5115:0709:3305:2403:4304:3708:4615:5602:2015:1906:4323:2517:0610:1802:5017:1405:3414:3820:5823:4423:5321:0616:3310:1900:00";
        break;
    case 1995:
        savethefunction_rvar = "00:0003:4220:5715:2411:1409:3410:2714:3721:4608:1121:0812:3405:1422:5716:0708:4123:0411:2520:2802:4905:3405:4402:5622:2416:0900:00";
        break;
    case 1996:
        savethefunction_rvar = "00:0009:3302:4721:1517:0415:2516:1720:2803:3614:0202:5818:2411:0404:4721:5714:3004:5317:1402:1708:3811:2311:3308:4504:1321:5800:00";
        break;
    case 1997:
        savethefunction_rvar = "00:0015:2208:3603:0422:5321:1422:0602:1709:2519:5108:4800:1316:5410:3603:4720:1910:4323:0308:0714:2717:1317:2214:3510:0203:4800:00";
        break;
    case 1998:
        savethefunction_rvar = "00:0021:1114:2608:5304:4303:0303:5708:0615:1601:4014:3806:0222:4416:2509:3702:0816:3304:5202:0820:1623:0323:1120:2515:5109:3800:00";
        break;
    case 1999:
        savethefunction_rvar = "00:0003:0020:1614:4210:3308:5209:4613:5521:0507:2920:2711:5104:3322:1415:2607:5722:2210:4119:4602:0504:5205:0102:1421:1415:2700:00";
        break;
    case 2000:
        savethefunction_rvar = "00:0008:5002:0520:3216:2214:4215:3519:4502:5413:1902:1617:4110:2204:0421:1513:3604:1116:3001:3507:5410:4110:4908:0303:2921:1600:00";
        break;
    case 2001:
        savethefunction_rvar = "00:0014:3807:5402:2022:1120:3021:2401:3308:4319:0708:0623:2916:1209:5203:0519:3410:0122:1807:2513:4216:3116:3713:5309:1703:0600:00";
        break;
    case 2002:
        savethefunction_rvar = "00:0020:2613:4408:0804:0102:1803:1407:2114:3300:5513:5505:1722:0115:4008:5401:2315:3004:0713:1419:3122:2022:2619:4215:0608:5500:00";
        break;
    case 2003:
        savethefunction_rvar = "00:0002:1519:3313:5709:5008:0709:0313:1020:2206:4419:4411:0603:5021:2914:4307:1221:3909:5619:0301:2004:0904:1501:3120:5514:4400:00";
        break;
    case 2004:
        savethefunction_rvar = "00:0008:0401:2219:4615:3913:5614:5218:5902:1112:3301:3316:5509:3903:1820:3212:5903:2815:4400:5207:0809:5810:0307:2002:4320:3300:00";
        break;
    case 2005:
        savethefunction_rvar = "00:0013:5207:1101:3421:2819:4520:4100:4808:0018:2307:2222:4515:2809:0802:2118:5109:1721:3506:4112:5915:4715:5413:0908:3402:2200:00";
        break;
    case 2006:
        savethefunction_rvar = "00:0009:4313:0007:2503:1701:3502:3006:3813:4900:1213:1204:3421:1814:5708:1100:4015:0703:2412:3118:4821:3721:4319:0014:2308:1300:00";
        break;
    case 2007:
        savethefunction_rvar = "00:0001:3218:5113:1409:0807:2408:2112:2719:4006:0119:0210:2303:0820:4614:0106:2920:5709:1318:2100:3703:2703:3200:4920:1214:0200:00";
        break;
    case 2008:
        savethefunction_rvar = "00:0007:2100:4019:0314:5713:1314:1018:1601:3911:5000:5116:1208:5702:3519:5012:1802:4615:0200:1006:2609:1609:2106:3802:0119:5100:00";
        break;
    case 2009:
        savethefunction_rvar = "00:0013:1006:2900:5220:4619:0219:5900:0507:1817:3906:4022:1714:4608:2401:3918:0708:3520:5105:5912:1515:0515:1012:2707:0501:4000:00";
        break;
    case 2010:
        savethefunction_rvar = "00:0019:0012:1806:4202:3500:5201:4805:5513:0723:2912:2903:5120:3514:1407:2823:5714:2402:4111:4818:0520:5421:0318:1613:4107:2800:00";
        break;
    case 2011:
        savethefunction_rvar = "00:0000:5018:0712:3208:2406:4307:3711:4618:5605:2418:1809:4302:2420:0613:1705:4920:1308:3317:3723:5702:4302:5200:0819:3213:1800:00";
        break;
    case 2012:
        savethefunction_rvar = "00:0006:4123:5618:4014:2512:2813:2017:1600:2510:4323:4014:4307:4501:2118:5111:2602:1614:4400:1806:4209:5209:5607:2002:3220:1600:00";
        break;
    case 2013:
        savethefunction_rvar = "00:0013:1606:2600:1920:1518:1919:0923:0506:1416:2805:2920:4413:3307:0900:4017:1408:0520:3306:2212:3115:4115:4513:0808:2102:0500:00";
        break;
    case 2014:
        savethefunction_rvar = "00:0020:0712:1506:2102:0400:0900:5704:5412:1222:1612:1702:3219:2112:5706:2723:0213:5302:2111:5118:2021:3021:3618:5814:1107:5000:00";
        break;
    case 2015:
        savethefunction_rvar = "00:0000:5718:0512:0907:5405:5606:4710:5817:5204:1117:0808:2002:0918:3012:1604:5119:5109:1017:4500:0903:2003:2500:4820:0113:4500:00";
        break;
    case 2016:
        savethefunction_rvar = "00:0006:4723:5018:1413:4411:4612:3716:3223:3009:5422:5414:0906:5700:3318:0310:3901:3013:4823:3405:5909:0909:3406:3801:5419:3500:00";
        break;
    case 2017:
        savethefunction_rvar = "00:0012:3605:4523:4919:3117:3618:2522:1405:2915:4204:4219:5712:4606:2123:5115:2707:1819:4605:2211:4714:5815:0312:2607:4001:2400:00";
        break;
    case 2018:
        savethefunction_rvar = "00:0018:2611:3405:3801:2223:2500:2804:2011:1821:3110:3001:2918:3312:1605:4022:1513:0701:3511:1117:3620:4720:5418:1713:3007:1400:00";
        break;
    case 2019:
        savethefunction_rvar = "00:0000:0917:2811:2807:1205:1406:0409:5917:0703:2816:1907:3300:2217:5711:2804:0318:5507:2417:0023:2502:3602:4200:0619:2013:0400:00";
        break;
    case 2020:
        savethefunction_rvar = "00:0006:0623:1017:1813:0211:0311:5315:4822:5509:0820:0713:4906:1023:4617:1609:5100:4313:1220:4905:1508:2608:3105:5601:0918:5400:00";
        break;
    case 2021:
        savethefunction_rvar = "00:0011:5505:0423:0018:5116:5417:4221:3704:4414:5703:5619:0911:5805:3323:0515:4006:3219:0104:3711:0414:1514:2111:4607:0000:4400:00";
        break;
    case 2022:
        savethefunction_rvar = "00:0017:4610:5404:5800:4522:4223:3203:2210:3320:4509:4400:5817:4611:2204:5221:2812:2000:5010:2716:5320:0420:1117:3512:4906:3300:00";
        break;
    case 2023:
        savethefunction_rvar = "00:0023:3516:4310:4706:3004:3105:2009:2116:2102:3315:3206:4623:3518:1010:4003:1602:2306:3816:1522:4101:5302:0023:2412:2311:2400:00";
        break;
    case 2024:
            savethefunction_rvar = "00:0004:4922:0716:2612:1210:2211:0615:0221:5908:0920:5912:0904:5019:4915:4408:0922:5411:1120:4302:5906:1406:1903:5623:1617:2000:00";
            break;
    case 2025:
            savethefunction_rvar = "00:0010:3203:5922:1018:0616:0717:0120:4803:5513:5602:5417:5610:4204:0421:2913:5104:3316:5119:0408:4011:5012:0309:3505:0423:0200:00";
            break;
    case 2026:
            savethefunction_rvar = "00:0016:2209:4404:0123:5121:5822:4502:3909:3819:4808:3623:4816:2409:5603:1219:4210:1822:4008:0414:2817:3717:5115:2310:5204:4900:00";
            break;
    case 2027:
            savethefunction_rvar = "00:0022:0915:2909:4605:3303:3904:2408:1815:1701:2414:1705:2522:1015:3609:0401:2616:1304:2814:0120:1623:3223:3821:1516:3710:4100:00";
            break;
    case 2028:
            savethefunction_rvar = "00:0003:5421:2115:3011:2509:2410:1614:0221:0907:1120:0911:1504:0121:2914:5307:2022:0010:2119:4402:0805:1305:2602:5422:2416:1900:00";
            break;
    case 2029:
            savethefunction_rvar = "00:0009:4103:0021:2017:0715:1716:0119:5802:5513:0701:5517:0909:4703:2202:4113:1103:5116:1101:3807:5711:0711:1608:4904:1322:1300:00";
            break;
    case 2030:
            savethefunction_rvar = "00:0015:3008:5403:0822:5921:0221:5101:4008:4318:4507:4022:4415:3008:5502:2418:4609:3621:5207:2613:4417:0017:0814:4410:0704:0900:00";
    case 2031:
            savethefunction_rvar = "00:0021:2214:4708:5704:5002:5003:4007:2714:3000:3413:2704:3521:1614:4808:1000:4215:2203:4913:1419:4222:4923:0520:3216:0209:5500:00";
            break;
    case 2032:
            savethefunction_rvar = "00:0003:1520:3014:4810:3108:3909:2113:1720:1306:2519:1410:2703:0820:4014:0406:3221:1709:3719:1001:2904:4504:5302:3021:5215:5500:00";
            break;
    case 2033:
            savethefunction_rvar = "00:0009:0702:3220:4116:3314:3115:2219:0702:1212:1301:1016:1209:0002:2419:5212:1503:0115:1900:5107:1310:2710:4008:1503:4421:4500:00";
            break;
    case 2034:
            savethefunction_rvar = "00:0015:0408:2602:4022:2920:3121:1701:0508:0318:0806:5622:0614:4308:1701:3518:0808:4721:1306:3913:0616:1516:3314:0409:3603:3300:00";
            break;
    case 2035:
            savethefunction_rvar = "00:0020:5514:1308:3104:1502:2103:0206:5313:4823:5412:4203:5020:3214:0007:2823:5314:4303:0112:3818:5722:1522:2320:0215:2509:3000:00";
            break;
    case 2036:
            savethefunction_rvar = "00:0002:4220:1014:1910:1308:1109:0212:4519:4905:4818:4409:4602:3119:5713:2205:4820:3108:5418:2200:4803:5804:1401:4421:1515:1200:00";
            break;
    case 2037:
            savethefunction_rvar = "00:0008:3301:5320:1115:5814:0514:4918:4301:3911:4800:3415:4608:2101:5419:1211:4202:2114:4500:1206:3709:4910:0307:3706:0621:0700:00";
            break;
    case 2038:
            savethefunction_rvar = "00:0014:2607:4802:0321:5119:5420:4000:2807:2717:3006:2221:2514:0807:3100:5917:2008:0920:2506:0112:2015:4015:5013:3008:5503:0100:00";
            break;
    case 2039:
            savethefunction_rvar = "00:0020:1613:4307:5203:4501:4202:3106:1513:1723:1712:1003:1419:5613:2506:4723:1713:5802:2311:4918:1621:2421:4219:1114:4408:3900:00";
            break;
    case 2040:
            savethefunction_rvar = "00:0002:0319:2013:3909:2307:3008:1112:0418:5805:0817:5509:0701:4519:1812:4005:0919:5208:1317:4400:0403:1903:2801:0420:2914:3200:00";
             break;
    case 2041:
            savethefunction_rvar = "00:0007:4701:1219:2415:1613:1714:0617:5100:5410:5323:4814:4907:3500:5718:2610:4801:3513:5223:2505:4609:0109:1206:4802:1520:1700:00";
            break;
    case 2042:
            savethefunction_rvar = "00:0013:3406:5901:1221:0319:0519:5223:4006:3916:4205:3020:3713:1506:4600:0516:3807:1719:4405:1011:3914:4815:0612:3608:0802:0300:00";
            break;
    case 2043:
            savethefunction_rvar = "00:0019:2412:4006:5802:4100:4701:2705:1912:1322:2111:0802:1718:5712:2705:5222:2013:0901:2911:0617:2720:4620:5518:3413:5608:0000:00";
            break;
    case 2044:
            savethefunction_rvar = "00:0001:1118:3612:4308:3506:3007:1911:0218:0604:0417:0108:0300:5018:1511:4204:0718:5307:1516:4723:1202:2502:4100:1419:4413:4200:00";
            break;
    case 2045:
            savethefunction_rvar = "00:0007:0100:2118:3514:2112:2413:0616:5623:5209:5822:4513:5606:3300:0717:2609:5800:3813:0422:3204:5908:1108:2906:0301:3419:3400:00";
            break;
    case 2046:
            savethefunction_rvar = "00:0012:5506:1500:3020:1418:1718:5722:4405:3815:3904:2719:3112:1305:3923:0715:3206:2318:4204:2010:4114:0214:1311:5507:2001:2700:00";
            break;
    case 2047:
            savethefunction_rvar = "00:0018:4112:0906:1702:0900:0400:5104:3111:3121:2710:1901:2018:0211:2904:5421:2512:1000:3710:0716:3619:4720:0617:3713:1007:0600:00";
            break;
    case 2048:
            savethefunction_rvar = "00:0000:2817:4612:0307:4705:5306:3310:2417:1603:2316:0707:1723:5317:2610:4603:1818:0106:2715:5922:2501:4101:5623:3219:0013:0100:00";
            break;
    case 2049:
            savethefunction_rvar = "00:0006:1723:4017:5213:4111:4212:2716:1323:1209:1122:0313:0205:4623:0816:3508:5723:4612:0421:4104:0407:2407:3705:1800:4518:5100:00";
            break;
    case 2050:
            savethefunction_rvar = "00:0012:0705:3323:4319:3417:3118:1822:0205:0115:0103:5018:5411:3205:0122:2014:5105:3117:5903:2709:5913:1113:3211:0506:4100:3700:00";
            break;
    case 2051:
            savethefunction_rvar = "00:0018:0111:1805:3501:1623:2123:5803:4810:3920:4609:3000:3917:1710:4804:1220:4111:2823:5009:2615:4919:0919:2117:0212:2706:3300:00";
            break;
    case 2052:
            savethefunction_rvar = "00:0023:4717:1311:2207:1205:0805:5509:3616:3702:3415:2806:2823:1516:3910:0802:3217:2005:4115:1421:3900:5401:0922:4518:1412:1600:00";
            break;
    case 2053:
            savethefunction_rvar = "00:0005:3522:5817:1213:0111:0211:4615:3322:2908:3221:1812:2605:0322:3615:5508:2923:0911:3721:0503:3506:4607:0504:3800:1118:0900:00";
            break;
    case 2054:
            savethefunction_rvar = "00:0011:3104:5023:0718:5016:5417:3321:2204:1414:1703:0218:0610:4604:1321:3914:0604:5717:1802:5809:2112:4412:5510:3806:0200:0900:00";
            break;
    case 2055:
            savethefunction_rvar = "00:0017:2110:4804:5500:4622:4023:2703:0710:0720:0308:5523:5516:3910:0403:3120:0010:4723:1408:4815:1818:3218:5116:2511:5705:5400:00";
            break;
    case 2056:
            savethefunction_rvar = "00:0023:1416:3210:4606:2904:3105:1008:5915:5101:5714:4105:5122:2716:0109:2101:5516:3805:0614:3821:0800:2400:4222:1917:5011:5000:00";
            break;
    case 2057:
            savethefunction_rvar = "00:0005:0922:2916:4112:2610:2611:0714:5121:4607:4520:3411:3504:1821:4115:0907:3322:2410:4320:2202:4506:0806:2204:0523:3317:4200:00";
            break;
    case 2058:
            savethefunction_rvar = "00:0010:5704:2522:3318:2416:1917:0420:4303:4013:3502:2317:2310:0303:3020:5313:2404:0716:3702:0708:4011:5312:1609:5005:2623:2400:00";
            break;
    case 2059:
            savethefunction_rvar = "00:0016:4810:0504:2300:0422:0722:4302:3109:1919:2308:0323:1115:4609:1802:4019:1109:5922:2508:0214:2917:5018:0415:4511:1205:1700:00";
            break;
    case 2060:
            savethefunction_rvar = "00:0022:3315:5710:0705:5603:5304:3708:1815:1601:1214:0205:0021:4415:0608:3500:5815:4804:0913:4720:1223:3223:4821:2716:5611:0000:00";
            break;
    }
    return savethefunction_rvar;
}

function ne() {
    if (localStorage.n == undefined) {
        localStorage.n = SysInfo(10);
    } else {
        Label14.textContent = "辅助码:" + localStorage.n;
    }
}
function alertWin(title, msg, w, h) {
    var titleheight = "22px"; // 窗口标题高度 
    var bordercolor = "#637B9C"; //窗口的边框颜色 
    var titlecolor = "#FFFFFF"; // 窗口的标题颜色 
    var titlebgcolor = "#637B9C"; // 窗口的标题背景色
    var bgcolor = "#FFFFff"; // 内容背景色
    var iWidth = document.documentElement.clientWidth;
    var iHeight = document.documentElement.clientHeight;
    var bgObj = document.createElement("div");
    bgObj.style.cssText = "position:absolute;left:0px;top:0px;width:" + iWidth + "px;height:" + Math.max(document.body.clientHeight, iHeight) + "px;filter:Alpha(Opacity=30);opacity:0.3;background-color:#000000;z-index:101;";
    document.body.appendChild(bgObj);
    var msgObj = document.createElement("div");
    msgObj.style.cssText = "position:absolute;font:11px '宋体';top:" + (iHeight - h) / 2 + "px;left:" + (iWidth - w) / 2 + "px;width:" + w + "px;height:" + h + "px;text-align:center;border:1px solid " + bordercolor + ";background-color:" + bgcolor + ";padding:1px;line-height:24px;z-index:102;";
    document.body.appendChild(msgObj);
    var table = document.createElement("table");
    msgObj.appendChild(table);
    table.style.cssText = "margin:0px;border:0px;padding:0px;";
    table.cellSpacing = 0;
    var tr = table.insertRow( - 1);
    var titleBar = tr.insertCell( - 1);
    titleBar.style.cssText = "width:100%;height:" + titleheight + "px;text-align:left;padding:3px;margin:0px;font:bold 13px '宋体';color:" + titlecolor + ";border:1px solid " + bordercolor + ";cursor:move;background-color:" + titlebgcolor;
    titleBar.style.paddingLeft = "10px";
    titleBar.innerHTML = title;
    var moveX = 0;
    var moveY = 0;
    var moveTop = 0;
    var moveLeft = 0;
    var moveable = false;
    var docMouseMoveEvent = document.onmousemove;
    var docMouseUpEvent = document.onmouseup;
    titleBar.onmousedown = function() {
        var evt = getEvent();
        moveable = true;
        moveX = evt.clientX;
        moveY = evt.clientY;
        moveTop = parseInt(msgObj.style.top);
        moveLeft = parseInt(msgObj.style.left);

        document.onmousemove = function() {
            if (moveable) {
                var evt = getEvent();
                var x = moveLeft + evt.clientX - moveX;
                var y = moveTop + evt.clientY - moveY;
                if (x > 0 && (x + w < iWidth) && y > 0 && (y + h < iHeight)) {
                    msgObj.style.left = x + "px";
                    msgObj.style.top = y + "px";
                }
            }
        };
        document.onmouseup = function() {
            if (moveable) {
                document.onmousemove = docMouseMoveEvent;
                document.onmouseup = docMouseUpEvent;
                moveable = false;
                moveX = 0;
                moveY = 0;
                moveTop = 0;
                moveLeft = 0;
            }
        };
    }

    var closeBtn = tr.insertCell( - 1);
    closeBtn.style.cssText = "cursor:pointer; padding:2px;background-color:" + titlebgcolor;
    closeBtn.innerHTML = "<span style='font-size:15pt; color:" + titlecolor + ";'>×</span>";
    closeBtn.onclick = function() {
        document.body.removeChild(bgObj);
        document.body.removeChild(msgObj);
    }
    var msgBox = table.insertRow( - 1).insertCell( - 1);
    msgBox.style.cssText = "font:10pt '宋体';";
    msgBox.colSpan = 2;
    msgBox.innerHTML = msg;

    function getEvent() {
        return window.event || arguments.callee.caller.arguments[0];
    }
}
