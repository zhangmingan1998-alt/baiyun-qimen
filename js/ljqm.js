var CSGW_12=["長生","沐浴","冠帶","臨官","帝旺","衰","病","死","墓","絕","胎","養"];
var _60JIAZHI = ["甲子","乙丑","丙寅","丁卯","戊辰","己巳","庚午","辛未","壬申","癸酉",
		"甲戌","乙亥","丙子","丁丑","戊寅","己卯","庚辰","辛巳","壬午","癸未",
		"甲申","乙酉","丙戌","丁亥","戊子","己丑","庚寅","辛卯","壬辰","癸巳",
		"甲午","乙未","丙申","丁酉","戊戌","己亥","庚子","辛丑","壬寅","癸卯",
		"甲辰","乙巳","丙午","丁未","戊申","己酉","庚戌","辛亥","壬子","癸丑",
		"甲寅","乙卯","丙辰","丁巳","戊午","己未","庚申","辛酉","壬戌","癸亥"];

var TIANGAN_CSGW=[//甲
"亥子丑寅卯辰巳午未申酉戌",
//乙
"午巳辰卯寅丑子亥戌酉申未",
//丙
"寅卯辰巳午未申酉戌亥子丑",
//丁
"酉申未午巳辰卯寅丑子亥戌",
//戊
"寅卯辰巳午未申酉戌亥子丑",
//己
"酉申未午巳辰卯寅丑子亥戌",
//庚
"巳午未申酉戌亥子丑寅卯辰",
//辛
"子亥戌酉申未午巳辰卯寅丑",
//壬
"申酉戌亥子丑寅卯辰巳午未",
//癸
"卯寅丑子亥戌酉申未午巳辰"];
var JIUGONG_DIZHI=["子","未申","卯","辰巳","","戌亥","酉","丑寅","午"];

function formatDate(date){
	return date.getFullYear() + "-"+ (date.getMonth()+1)+"-"+date.getDate() + " "+date.getHours()+":"+date.getMinutes()+":"+date.getSeconds();
}
function paiDaYun(date,jq,cY,cM){
	var jyDate = new Date(date.getTime());
	if (!document.getElementById("paiDaYun").checked){
		return "";
	}
	var year = jyDate.getFullYear();
	var year1=year;
	var year2=year;
	
	var sex = document.getElementById("sex0").checked ? 0 : 1;
	var isShunPai;
	if (sex == 0){
		isShunPai = cY % 2 == 0;
	}else{
		isShunPai = cY % 2 == 1;
	}
	
	var jq2 = jq;
	if (jq2 % 2 != 0){
		++jq2;
	}
	if (jq2>23){//如果>23，表示下壹年的節氣（小寒）
		jq2=0;
		++year2;
	}
	
	var jq1;
	if (jq==0){
		jq1 = 22;
		--year1;
	}else{
		jq1=jq%2==0?jq-2:jq-1;
	}

	var jqDate1=sTerm(year1,jq1);
	var jqDate2=sTerm(year2,jq2);
	var time;
	if (isShunPai){
		time = jqDate2.getTime()-jyDate.getTime();
	}else{
		time = jyDate.getTime() - jqDate1.getTime();
	}
	//alert(formatDate(jqDate1) + "->"+formatDate(jqDate2) + "->"+formatDate(jyDate));
	
	var DAY_TIME=24 * 3600000;
	var time2 = time /DAY_TIME;
	var dayCount = Math.floor(time2);
	if (dayCount>32){
		alert("天數超界！請與開發者聯系排查原因！");
		return "";
	}
	
	var x = Math.floor(dayCount/3);
	if (x>0){
		jyDate.setFullYear(jyDate.getFullYear() + x);
	}
	x = dayCount % 3;
	if (x>0){
		jyDate.setMonth(jyDate.getMonth()+x * 4);
	}
	
	time2 -= dayCount;
	time2 *= 24;
	x = Math.floor(time2);
	if (x>0){
		var x2 = x*5;
		var monthCount = Math.floor(x2 / 30);
		if (monthCount>0){
			jyDate.setMonth(jyDate.getMonth()+monthCount);
			x2 %= 30;
		}
		jyDate.setDate(jyDate.getDate() + x2);
	}
	
	
	time2-=x;
	time2 *= 60;
	x = Math.floor(time2);
	if (x>0){
		jyDate.setHours(jyDate.getHours() + x * 2);
	}
	
	time2-=x;
	time2 *= 60;
	x = Math.floor(time2);
	if (x>0){
		jyDate.setMinutes(jyDate.getMinutes() + x * 2);
	}
	
	var stepCount = 8;
	var startYear = jyDate.getFullYear();
	var startAge = startYear-date.getFullYear();
	var html='<div class="jiao_yun" style="display:none;"><p>節氣：'+formatDate(jqDate1)+"～"+formatDate(jqDate2)+"</p>";
	
	time2 = time /DAY_TIME;
	x = Math.floor(time2);
	html+="<p>天數："+x;
	time2 -= dayCount;
	time2 *= 24;
	x = Math.floor(time2);
	html+="，時數："+x;
	
	time2-=x;
	time2 *= 60;
	x = Math.floor(time2);
	html+="，分數："+x;
	
	time2-=x;
	time2 *= 60;
	x = Math.floor(time2);
	html+="，秒數："+x;
	html+="<p>三天壹年，壹天4個月，</p><p>1個小時5天（30天算壹個月），</p><p>1分鐘等於2小時，1秒等於2分鐘</p>";
	
	html+="</p><p>交運時間："+formatDate(jyDate)+"</p>";
	html+="</div>";
	html+='<div class="pai_da_yun"><table cellspacing="0" cellpadding="0" onclick="toggleLiuNianList()" ondblclick="toggleJiaoYunCalc()">';
	
	html+='<tr class="age_list">';
	html+='<td>岁数</td>';
	for(var i=0;i<stepCount;++i){
		html+="<td>"+startAge+"</td>";
		startAge+=10;
	}
	html+="</tr>";
	
	
	var gan = cM % 10;
	var zhi = cM % 12;
	html+='<tr class="dayun_list">';
	html+="<td>大运</td>";
	for(var i=0;i<stepCount;++i){
		if (isShunPai){
			if(++gan==10){
				gan=0;
			}
			if(++zhi==12){
				zhi=0;
			}
		}else{
			if(--gan<0){
				gan=9;
			}
			if(--zhi<0){
				zhi=11;
			}
		}
		var gz=Gan[gan] + Zhi[zhi];
		html+="<td>"+gz+"</td>";
	}
	html+="</tr>";

	html+='<tr class="liunian_list">';
	html+='<td>起于</td>';
	var x=startYear;
	for(var i=0;i<stepCount;++i){
		html+="<td>"+x+"</td>";
		x+=10;
	}
	html+="</tr>";
	
	for(var i = 0;i<10;++i){
		x=startYear+i;
		html+='<tr class="liunian_tr" style="display:none;"><td></td>';
		for(var j=0;j<stepCount;++j){
			var n = (x-1984)%60;
			if(n<0){
				n+=60;
			}
			var gan = n % 10;
			var zhi= n % 12;
			var gz=Gan[gan] + Zhi[zhi];
			html+="<td>"+gz+"</td>";
			x+=10;
		}
		html+="</tr>";
	}
	
	html+='<tr class="liunian_list liunian_tr" style="display:none;">';
	html+='<td>止于</td>';
	var x=startYear;
	for(var i=0;i<stepCount;++i){
		x+=9;
		html+="<td>"+x+"</td>";
		++x;
	}
	html+="</tr>";
	
	html+="</table></div>";
	return html;
}

var clickCount=0;
var showLiuNianList=false;
function toggleLiuNianList(){
	showLiuNianList=!showLiuNianList;
	var display=showLiuNianList?'':'none';
	$qsa('tr.liunian_tr').forEach(function(e){
		e.style.display=display;
	});
}
function toggleJiaoYunCalc(){
	if (clickCount<3){
		++clickCount;
		return;
	}
	
	var style = document.querySelector("div.jiao_yun").style;
	style.display = style.display == '' ? 'none' : '';
}
function getUrlHtml(url,removeFirstPage){
	url += url.indexOf('?')!=-1?'&':'?';
	url+=(new Date()).getTime();
	var ajax = new XMLHttpRequest();
	ajax.open("get",url,false);
	ajax.send(null);
  if(ajax.readyState == 4){
      if(ajax.status >=200&&ajax.status<=207||ajax.status==304){
        var text= ajax.responseText;
        if (removeFirstPage){
        	var i=text.indexOf('</p>');
        	text = text.substring(i+5);
        }
        return text;
      }
  }
  return "獲取失敗！";
}

function $qs(selector,dom){
	if(!dom)dom=document;
	return dom.querySelector(selector);
}
function $qsa(selector,dom){
	if(!dom)dom=document;
	return dom.querySelectorAll(selector);
}
function paipanCallback(){
	var tds=$qsa('table.gridst td');
	tds.forEach(function(e){
		if (!e.classList.contains('girdnone')){
			e.addEventListener('click',gongCellOnClick);
		}
	});
}
function getParentTag(objChildren, parentTagName) {
	if (!objChildren)return null;
	
	var _findTag = "FORM";
	if (parentTagName != null) {
		_findTag = parentTagName;
	}
	if(objChildren.tagName && objChildren.tagName.toUpperCase() == _findTag.toUpperCase()){
		return objChildren;
	}
	
	if (objChildren.parentNode==null)return null;
	if (!objChildren.parentNode.tagName ||objChildren.parentNode.tagName.toUpperCase() != _findTag.toUpperCase()) {
		return getParentTag(objChildren.parentNode, parentTagName);
	} else {
		return objChildren.parentNode;
	}
}
var bkLayers=[];
function gongCellOnClick(){
	var s=$qs('span.headst').innerText;
	var n=s.indexOf('值符:')+3;
	var zhiFuXing=s.substring(n,n+3);
	
	n=s.indexOf('值使:')+3;
	var zhiShiMen=s.substring(n,n+2);
	
	s=this.innerText;
	if (s.length<5){
		var xyDom=$qs('#qmzj');
		if (!xyDom){
			var div=document.createElement("div");
			div.id='qmzj';
			document.body.appendChild(div);
		}
		xyDom=$qs('#qmzj');
		html = '<h2>'+
					'<div onclick="closeQmzj()" class="ui-btn-left ui-btn-corner-all ui-btn  ui-btn-a ui-btn-icon-right  ui-shadow" style="margin-left:-7px;margin-top:-7px;;float:left;">'+
					'<span class="ui-btn-inner ui-btn-corner-all" style="padding-top:5px;padding-bottom:5px;"><span class="ui-btn-text">返回</span> <span class="ui-icon ui-icon-back ui-icon-shadow"></span></span>'+
				'</div><span class="title">体涵奇门遁甲</span></h2>';
		html+=getUrlHtml('qmzj.html',false);
		xyDom.innerHTML=html;
		xyDom.style.display='';
		return;
	}
	
	var ss = s.split("\n");
	s=ss[0];
	var baShen=s.substring(0,1);
	
	s=ss[1];
	var tianPan=s.charAt(0);
	var s2=s.charAt(1);
	if (s2!='　'){
		tianPan+=s2;
	}
	var jiuXing=s.charAt(s.length-1);
	
	s=ss[2];
	var diPan=s.charAt(0);
	s2=s.charAt(1);
	if (s2!='　'){
		diPan+=s2;
	}
	var baMen=s.charAt(s.length-1);
	
	//alert(baShen+tianPan + jiuXing);
	//alert(diPan+baMen);
	var baShenIndex = shen2.indexOf(baShen);
	var jiuXingIndex=xing.indexOf(jiuXing);
	var baMenIndex=men.indexOf(baMen);
	
	//getUrl('xy/bamen/'+menIndex+'.html');
	
	var table = getParentTag(this,"TABLE");
	var tds=$qsa('td',table);
	var tdIndex=-1;
	var td=this;
	tds.forEach(function(e,i){
		if (e==td){
			tdIndex=i;
		}
	});
	
	var yg=-1;
	var gongIndex=-1;
	switch(tdIndex){
		case 6:
			yg=5;
			gongIndex=4;
			break;
		case 7:
			yg=2;
			gongIndex=9;
			break;
		case 8:
			yg=9;
			gongIndex=2;
			break;
		case 11:
			yg=10;
			gongIndex=3;
			break;
		case 13:
			yg=14;
			gongIndex=7;
			break;
		case 16:
			yg=15;
			gongIndex=8;
			break;
		case 17:
			yg=22;
			gongIndex=1;
			break;
		case 18:
			yg=19;
			gongIndex=6;
			break;
	}
	
	var yinGan;
	if (yg!=-1){
		td=tds[yg];
		s=td.innerText;
		ss=s.split('\n');
		yinGan=ss[ss.length-1];
	}
	//alert(yinGan);
	
	var xyDom=$qs('#xiangyi');
	bkLayers=[];
  document.body.childNodes.forEach(function(e){
  	if(e==xyDom)return;
  	if (!e.style || e.style.display == 'none')return;
  	
  	e.style.display='none';
  	bkLayers.push(e);
  });
  
  var h = document.body.offsetHeight - 2;
	xyDom.style.height = h+"px";
  xyDom.style.display='';
  
  var jiuGongNames='坎坤震巽中乾兌艮离';
  var title=jiuGongNames.charAt(gongIndex-1)+nStr1[gongIndex]+'宮解盘';
   $qs('h2 span.title',xyDom).innerText=title;
  
  var baShenNames=[" ","值符","螣蛇","太阴","六合","白虎","玄武","九地","九天"];
  var baShenName=baShenNames[baShenIndex];
  var html='<li><div class="item_header">八神：'+baShenName+'</div>';
  html+='<div class="item_body" style="display:none;">';
  html+=getUrlHtml('xy/bashen/'+baShenIndex+'.html',true);
  html+='</div></li>';
  
  var xingName = xing[jiuXingIndex];
  html+='<li><div class="item_header">九星：天'+xingName;
  if (zhiFuXing.charAt(1) == xingName){
  	html+='<span style="color:red;font-weight:bold;">【值符星】</span>';
  }
  html+='</div><div class="item_body" style="display:none;">';
  html+=getUrlHtml('xy/jiuxing/'+jiuXingIndex+'.html',true);
  html+='</div></li>';
  
  var menName=men[baMenIndex];
  html+='<li><div class="item_header">八門：'+menName+'门';
  if (zhiShiMen.charAt(0)==menName){
  	html+='<span style="color:red;font-weight:bold;">【值使门】</span>';
  }
  html+='</div><div class="item_body" style="display:none;">';
  html+=getUrlHtml('xy/bamen/'+baMenIndex+'.html',true);
  html+='</div></li>';
  
  var set = new Set();
  for(var i=0;i<tianPan.length;++i){
  	var x=tianPan.charAt(i);
  	if (x!='　')set.add(x);
  }
  for(var i=0;i<diPan.length;++i){
  	var x=diPan.charAt(i);
  	if (x!='　')set.add(x);
  }
  for(var i=0;i<yinGan.length;++i){
  	var x=yinGan.charAt(i);
  	if (x!='　')set.add(x);
  }
  
  if (baShenIndex == 1){
  	html+='<li><div class="item_header">甲</div>';
	  html+='<div class="item_body" style="display:none;">';
	  html+=getUrlHtml('xy/sanqiliuyi/1.html',true);
	  html+='</div></li>';
	}
  set.forEach(function(gan){
  	var index=Gan.indexOf(gan)+1;
  	html+='<li><div class="item_header">'+gan+'</div>';
	  html+='<div class="item_body" style="display:none;">';
	  html+=getUrlHtml('xy/sanqiliuyi/'+index+'.html',true);
	  html+='</div></li>';
  });
  
  //---------十幹克應---------
  var tset = new Set();
  for(var i=0;i<tianPan.length;++i){
  	var x=tianPan.charAt(i);
  	if (x!='　')tset.add(x);
  }
  var dset = new Set();
  for(var i=0;i<diPan.length;++i){
  	var x=diPan.charAt(i);
  	if (x!='　')dset.add(x);
  }
  
  tset.forEach(function(tg){
  	var tgi=Gan.indexOf(tg)+1;
  	var text =getUrlHtml('xy/shigankeying/'+tgi+'.html');
  	dset.forEach(function(dg){
  		var dgi=Gan.indexOf(dg);
  		var tag='<p>'+dgi+'、'+tg+'＋'+dg;
  		
  		var i1 = text.indexOf(tag);
  		var i2=text.length;
  		if (dgi<9){
  			var dgi2=dgi+1;
  			var dg2=Gan[dgi2];
  			tag='<p>'+dgi2+'、'+tg+'＋'+dg2;
  			i2 = text.indexOf(tag);
  		}
  		var text2=text.substring(i1,i2);
  		var i=text2.indexOf('</p>');
  		if (i!=-1)
  			text2 = text2.substring(i+5);
  		
  		html+='<li><div class="item_header">'+tg+'＋'+dg+'</div>';
		  html+='<div class="item_body" style="display:none;">';
		  html+=text2;
		  html+='</div></li>';
  	});
  });
  
  $qs('ul',xyDom).innerHTML=html;
  $qsa('li>div.item_header',xyDom).forEach(function(e){
  	e.addEventListener('click',xiangYiItemOnClick);
  });
  
  //-----計算十幹旺衰--------
  var jqZhi = JIUGONG_DIZHI[gongIndex-1];
	html="<p><label>天盘干：</label>";
	for(var i=0;i<tianPan.length;++i){
  	var x=tianPan.charAt(i);
  	if (x=='　')continue;
  	
  	if (i>0){
  		html+="　　";
  	}
  	html+=x+'[';
  	var index=Gan.indexOf(x);
  	for(var j=0;j<jqZhi.length;++j){
  		if (j>0){
  			html+="、";
  		}
			var dz=jqZhi[j];
  		var i2 = TIANGAN_CSGW[index].indexOf(dz);
  		html+=dz+'—'+CSGW_12[i2];
  	}
  	html+=']';
  }
	html+="</p>";
	
	html+="<p><label>地盘干：</label>";
	for(var i=0;i<diPan.length;++i){
  	var x=diPan.charAt(i);
  	if (x=='　')continue;
  	
  	if (i>0){
  		html+="　　";
  	}
  	html+=x+'[';
  	var index=Gan.indexOf(x);
  	for(var j=0;j<jqZhi.length;++j){
  		if (j>0){
  			html+="、";
  		}

			var dz=jqZhi[j];
  		var i2 = TIANGAN_CSGW[index].indexOf(dz);
  		html+=dz+'—'+CSGW_12[i2];
  	}
  	html+=']';
  }
	html+="</p>";
	
	html+="<p><label>引　干</label>："+yinGan+'</p>';
	html+="<p><label>八　神：</label>"+baShenName+'　<label>九星：</label>天'+jiuXing+'星　<label>八门：</label>'+baMen+'门</p>';
	
	$qs('div.xy_basic').innerHTML=html;
}
function xiangYiItemOnClick(){
	if (this.classList.contains('expand')){
		this.classList.remove('expand');
		$qs('div.item_body',this.parentNode).style.display='none';
	}else{
		this.classList.add('expand');
		$qs('div.item_body',this.parentNode).style.display='';
	}
}
function closeXingYi(){
	bkLayers.forEach(function(e){
		e.style.display='';
	});
	bkLayers=[];
	var e=$qs('#page_1');
	if (e)e.style.display='block';
	
	var xyDom=$qs('#xiangyi');
	$qs('ul',xyDom).innerHTML='';
	
	xyDom.style.display='none';
}

function closeQmzj(){
	bkLayers.forEach(function(e){
		e.style.display='';
	});
	bkLayers=[];
	var e=$qs('#page_1');
	if (e)e.style.display='block';
	
	var xyDom=$qs('#qmzj');
	xyDom.innerHTML='';
	
	xyDom.style.display='none';
}
