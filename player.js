/* Plyr over the YouTube embed in the video dialog (#fr). Local files, no CDN. Falls back to the plain YouTube iframe on any problem. */
(function(){
var fr=document.getElementById("fr");if(!fr||!window.MutationObserver)return;
var st=document.createElement("style");st.textContent=".fr .plw{width:100%;aspect-ratio:16/9;background:#000;overflow:hidden}.fr .plyr{width:100%;direction:ltr;--plyr-color-main:#28c878;--plyr-video-background:#000;--plyr-font-family:\"Tajawal\",\"Segoe UI\",Tahoma,sans-serif;--plyr-control-radius:10px;--plyr-menu-background:#0b2b23;--plyr-menu-color:#fff;--plyr-tooltip-background:#0b2b23;--plyr-tooltip-color:#fff}.plyr--video .plyr__control--overlaid{background:#28c878;color:#032015}.plyr--video .plyr__control:hover,.plyr--video .plyr__control[aria-expanded=true]{background:#28c878;color:#032015}";document.head.appendChild(st);
var PL=null,loading=null,timer=null,failed=false;
function load(cb){if(window.Plyr)return cb();if(failed)return cb(1);if(loading)return loading.push(cb);loading=[cb];
 var l=document.createElement("link");l.rel="stylesheet";l.href="plyr.css";document.head.appendChild(l);
 var j=document.createElement("script");j.src="plyr.min.js";
 j.onload=function(){var q=loading;loading=null;q.forEach(function(f){f()})};
 j.onerror=function(){failed=true;var q=loading;loading=null;q.forEach(function(f){f(1)})};
 document.head.appendChild(j)}
function kill(){clearTimeout(timer);if(PL){try{PL.destroy()}catch(x){}PL=null}}
function upgrade(ifr){
 var m=(ifr.getAttribute("src")||"").match(/youtube(?:-nocookie)?\.com\/embed\/(?!videoseries)([\w-]{11})(?:\?|$)/);
 if(!m||ifr.getAttribute("data-pl")==="off")return;
 var id=m[1],orig=ifr,w=document.createElement("div");w.className="plw";
 var d=document.createElement("div");d.setAttribute("data-plyr-provider","youtube");d.setAttribute("data-plyr-embed-id",id);
 w.appendChild(d);
 function back(){kill();orig.setAttribute("data-pl","off");if(w.isConnected)fr.replaceChild(orig,w)}
 fr.replaceChild(w,orig);
 timer=setTimeout(back,9000);
 load(function(err){
  if(err||!window.Plyr||!d.isConnected){if(w.isConnected)back();return}
  try{
   PL=new Plyr(d,{autoplay:true,iconUrl:"plyr.svg",controls:["play-large","rewind","play","fast-forward","progress","current-time","duration","mute","volume","settings","fullscreen"],settings:["speed"],speed:{selected:1,options:[0.75,1,1.25,1.5,2]},seekTime:10,keyboard:{focused:true,global:false},
   i18n:{rewind:"رجوع 10 ثوان",play:"تشغيل",pause:"إيقاف مؤقت",fastForward:"تقديم 10 ثوان",mute:"كتم",unmute:"إلغاء الكتم",settings:"الإعدادات",speed:"السرعة",normal:"عادي",enterFullscreen:"ملء الشاشة",exitFullscreen:"خروج"},
   youtube:{rel:0,iv_load_policy:3,modestbranding:1,playsinline:1,cc_load_policy:0}});
   PL.on("playing",function(){clearTimeout(timer)});
   PL.on("error",back);
  }catch(x){back()}})}
new MutationObserver(function(){
 var f=fr.querySelector("iframe");
 if(f&&!f.closest(".plw"))upgrade(f);
 else if(!fr.firstChild)kill();
}).observe(fr,{childList:true});
})();
