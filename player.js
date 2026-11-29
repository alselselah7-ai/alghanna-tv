/* Plyr-based professional player for the video dialog. Wraps the YouTube embed that the site opens in #fr. */
(function(){
var CSS="https://cdn.jsdelivr.net/npm/plyr@3.7.8/dist/plyr.css",JS="https://cdn.jsdelivr.net/npm/plyr@3.7.8/dist/plyr.polyfilled.min.js";
var fr=document.getElementById("fr");if(!fr)return;
var st=document.createElement("style");st.textContent=".fr .plw{width:100%;height:100%}.fr .plyr{height:100%;direction:ltr;--plyr-color-main:#28c878;--plyr-video-background:#000;--plyr-font-family:\"Tajawal\",\"Segoe UI\",Tahoma,sans-serif;--plyr-control-radius:10px;--plyr-menu-background:#0b2b23;--plyr-menu-color:#fff;--plyr-tooltip-background:#0b2b23;--plyr-tooltip-color:#fff}.fr .plyr__video-embed{height:100%}.plyr--video .plyr__control--overlaid{background:#28c878;color:#032015}.plyr--video .plyr__control:hover,.plyr--video .plyr__control[aria-expanded=true]{background:#28c878;color:#032015}";document.head.appendChild(st);
var PL=null,loading=null;
function load(cb){if(window.Plyr)return cb();if(loading)return loading.push(cb);loading=[cb];
 var l=document.createElement("link");l.rel="stylesheet";l.href=CSS;document.head.appendChild(l);
 var j=document.createElement("script");j.src=JS;
 j.onload=function(){var q=loading;loading=null;q.forEach(function(f){f()})};
 j.onerror=function(){var q=loading;loading=null;q.forEach(function(f){f(1)})};
 document.head.appendChild(j)}
function kill(){if(PL){try{PL.destroy()}catch(x){}PL=null}}
function upgrade(ifr){
 var m=(ifr.getAttribute("src")||"").match(/youtube\.com\/embed\/([\w-]{11})(?:\?|$)/);
 if(!m)return;
 var id=m[1],orig=ifr;
 var w=document.createElement("div");w.className="plw";
 var d=document.createElement("div");d.id="plv";d.setAttribute("data-plyr-provider","youtube");d.setAttribute("data-plyr-embed-id",id);
 w.appendChild(d);
 fr.replaceChild(w,orig);
 load(function(err){
  if(err||!window.Plyr||!d.isConnected){if(w.isConnected)fr.replaceChild(orig,w);return}
  PL=new Plyr(d,{autoplay:true,controls:["play-large","rewind","play","fast-forward","progress","current-time","duration","mute","volume","settings","pip","fullscreen"],settings:["speed"],speed:{selected:1,options:[0.75,1,1.25,1.5,2]},seekTime:10,keyboard:{focused:true,global:false},
   i18n:{rewind:"رجوع 10 ثوان",play:"تشغيل",pause:"إيقاف مؤقت",fastForward:"تقديم 10 ثوان",mute:"كتم",unmute:"إلغاء الكتم",settings:"الإعدادات",speed:"السرعة",normal:"عادي",enterFullscreen:"ملء الشاشة",exitFullscreen:"خروج",pip:"نافذة صغيرة"},
   youtube:{rel:0,iv_load_policy:3,modestbranding:1,playsinline:1,cc_load_policy:0}});
  PL.on("ready",function(){try{PL.play()}catch(x){}})})}
new MutationObserver(function(){
 var f=fr.querySelector("iframe");
 if(f&&!f.closest(".plw"))upgrade(f);
 else if(!fr.firstChild)kill();
}).observe(fr,{childList:true});
})();
