/*****************************************************************************
              超级年历    制作:佛山谭剑泉  year2000@21cn.com
*****************************************************************************/

<!--
            var gNum
            for(i=0;i<6;i++) {
               document.write('<tr align=center>');
               for(j=0;j<7;j++) {
                  gNum = i*7+j;
                  document.write('<td class="tablegirdst" id="GD' + gNum +'" onClick="mOvr(' + gNum +');">');
                  document.write('<B><span class="tablegirdst" id="SD' + gNum +'" >');
                  if(j == 0) document.write('<font color=red>')
                  if(j == 6) document.write('<font color=green>')
//                     if(i%2==1) document.write('<font color=red>')
//                        else document.write(' <font color=red>')
                  document.write(' </font></span></B><br>');
                  document.write('<span class="tablegirdstsm" id="LD' + gNum + '" > </span></td>')
               }
               document.write('</tr>')
            }
//-->