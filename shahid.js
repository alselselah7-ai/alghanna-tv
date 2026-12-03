/* تصميم على نمط تطبيقات البث (تخطيط وإحساس فقط): رأس شفاف فوق البانر، بانر كبير، أزرار دائرية، شريط تصنيفات عائم، تنقل سفلي داكن. للجوال فقط. */
(function(){
if(window.__shahidStyle)return;window.__shahidStyle=1;
var BG="#0e0f16",NAVBG="#181a24";
var css="@media(max-width:820px){"
+":root{--bg:"+BG+";--bg2:"+BG+";--band:transparent;--ln:rgba(255,255,255,.1);--hh:60px;--nv:66px}"
+"html,body{background:"+BG+"!important}body::before,body::after{display:none!important}"
/* الرأس: شفاف فوق البانر */
+"header{position:absolute!important;top:0;inset-inline:0;z-index:40;background:linear-gradient(180deg,rgba(0,0,0,.55),rgba(0,0,0,0))!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 6px;height:auto;min-height:var(--hh)}"
+"header .brand small{display:none}header .brand b{font-size:14px;white-space:nowrap}header .brand{gap:6px;min-width:0}header .brand img{height:34px}"
+"header .mct,header .round,header .lang{border:0!important;background:transparent!important;box-shadow:none!important;width:36px;min-width:36px;height:36px;padding:0;color:#fff}header .mct svg{width:22px;height:22px}"
+"header .lang{width:auto;min-width:0;padding:0 6px;font-weight:700;font-size:13px}header .lang svg,header .lang .gl{display:none}"
+"#mpill{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 16px;border-radius:999px;background:#fff;color:#111;font:800 13.5px var(--f);white-space:nowrap}#mpill i{width:8px;height:8px;border-radius:50%;background:#e53935}"
+"#msrch{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;color:#fff}#msrch svg{width:24px;height:24px}"
+".page,#sbx,#rows:not(:first-child){scroll-margin-top:0}"
+"body:not([data-mr=home]){padding-top:calc(var(--hh) + 12px)}"
/* البانر */
+".hero{min-height:0!important;height:calc(100svh - var(--nv) - 150px);min-height:470px!important;max-height:620px!important;margin:0}"
+".hero .sl .bg{inset:0}.hero .sl .bg img{width:100%;height:100%;object-fit:cover;object-position:center 20%}"
+".hero .sl .bg::after,.hero .sl::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,15,22,0) 35%,rgba(14,15,22,.82) 72%,"+BG+" 100%);pointer-events:none}"
+".sl .in{position:absolute;inset-inline:0!important;max-width:none!important;bottom:56px!important;display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 22px;z-index:3}"
+".sl h2{font-size:30px!important;line-height:1.25;font-weight:800;margin:0 0 8px!important;text-shadow:0 2px 14px rgba(0,0,0,.6)}"
+".sl .kick{order:3;font-size:13.5px!important;color:#f3b36b!important;font-weight:600;margin:6px 0 14px}.sl .meta{order:2;font-size:13px;color:#d4d6df}.sl p{display:none}"
+".sl .btn{order:4}.mhb{order:4;display:flex;align-items:center;justify-content:center;gap:12px;width:100%}"
+".mhb .btn,.sl .in>.btn{flex:1;max-width:none;height:50px!important;border-radius:999px!important;background:#fff!important;color:#14151c!important;font-weight:800;font-size:17px!important;padding:0 20px!important;border:0;display:inline-flex;align-items:center;justify-content:center;gap:8px}"
+".mhb .btn::after{content:'\\25B6';font-size:14px;order:-1;transform:scaleX(-1)}"
+".mc{flex:none;width:46px;height:46px;border-radius:50%;border:0;background:rgba(255,255,255,.18);backdrop-filter:blur(8px);color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.mc svg{width:22px;height:22px}"
+".mc.fav{color:#ff4d6d}.mc.fav svg{fill:currentColor}"
+"#mchips{overflow-x:auto;scrollbar-width:none}#mchips::-webkit-scrollbar{display:none}#mchips a{padding:0 8px!important;font-size:13px!important}#mchips a.fv{color:#ff7a93}#mchips a.fv svg{width:14px;height:14px;vertical-align:-2px;margin-inline-end:3px;fill:currentColor;stroke:currentColor}"
+".dots{inset-inline:0!important;bottom:22px!important;display:flex;justify-content:center;gap:7px;z-index:4}.dots i,.dots button,.dots span{height:6px!important;border-radius:3px;background:rgba(255,255,255,.35)!important}.dots .on{background:#fff!important;width:30px!important}"
/* شريط البث */
+".mlive{margin:6px 14px 4px;background:#1a1c27!important;border:0!important;border-radius:14px;box-shadow:none!important;padding:12px 14px}.mlive b{font-size:16px}.mlive span.g{background:#fff;color:#111}"
/* الأقسام */
+".sec{padding:14px 0 4px}.sec h2{font-size:17px;font-weight:800;padding-inline:14px;display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}"
+".sec h2 span::before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--ac);margin-inline-end:8px;vertical-align:middle;box-shadow:12px 0 0 #fff}"
+".sec h2 button.sa{color:#9ea1b0;font-size:13px;font-weight:600}"
+".rail{padding-inline:14px}.rail .arrow{display:none!important}.track{gap:10px;padding-bottom:6px;scroll-padding-inline:14px}"
+".card{width:min(44vw,176px)!important}.im{border-radius:10px!important}.im::after{display:none!important}.card b{font-size:13px!important;font-weight:600;color:#e8e9ef;margin-top:7px;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.card small{font-size:11.5px;color:#9ea1b0}"
+".track.all .card{width:100%!important}"
+".info,footer{color:#9ea1b0}"
/* التصنيفات العائمة */
+"#mchips{position:fixed;z-index:49;inset-inline:0;bottom:calc(var(--nv) + env(safe-area-inset-bottom,0px) + 12px);margin:0 auto;width:max-content;max-width:calc(100vw - 28px);display:flex;align-items:center;padding:0 6px;height:46px;border-radius:999px;background:rgba(44,47,62,.92);backdrop-filter:blur(14px);box-shadow:0 6px 24px rgba(0,0,0,.5)}"
+"#mchips a{padding:0 14px;font-size:14px;font-weight:700;color:#fff;white-space:nowrap;position:relative}#mchips a+a::before{content:'';position:absolute;inset-inline-end:100%;top:50%;height:16px;width:1px;margin-top:-8px;background:rgba(255,255,255,.22)}"
+"body{padding-bottom:calc(var(--nv) + env(safe-area-inset-bottom,0px) + 70px)!important}"
/* التنقل السفلي */
+"#mnav{background:"+NAVBG+"!important;border-top:0!important;backdrop-filter:none;align-items:center;box-shadow:0 -1px 0 rgba(255,255,255,.04)}"
+"#mnav a,#mnav a.lv2{color:#8c8fa0!important;font-size:11.5px;gap:4px}#mnav a.on,#mnav a.on.lv2{color:#fff!important}#mnav a.on span{font-weight:800}"
+"#mnav a.lv2 i{width:auto;height:auto;margin:0;border:0;background:none!important;box-shadow:none;color:inherit;display:flex}#mnav a.lv2 i svg{width:26px;height:26px}#mnav a.lv2 span{margin:0}"
+"#mnav a.on svg{filter:drop-shadow(0 0 0 #fff)}"
+"#mtoast{background:#232636!important;border:0!important}"
+"}"
+"@media(min-width:821px){#mpill,#msrch,#mchips,.mhb,.mc{display:none!important}}"
+"body.inlive #mchips,body.inlive #mpill{display:none!important}body.inlive header{display:none!important}";
var st=document.createElement("style");st.id="mshahid";st.textContent=css;document.head.appendChild(st);

function g(i){return document.getElementById(i)}
function tr(k,d){try{var v=T(k);return v&&v!==k?v:d}catch(e){return d}}
var SH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';
var BELL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
var HEART='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>';
var SRCH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
var LIVEI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/></svg>';

function mr(){var h=(location.hash||"#home").slice(1)||"home";document.body.dataset.mr=h}mr();addEventListener("hashchange",mr);
/* الرأس: زر بث مباشر + بحث */
var hd=document.querySelector("header");
if(hd){var pill=document.createElement("a");pill.id="mpill";pill.href="#live";pill.innerHTML="<i></i><span></span>";
 var sr=document.createElement("a");sr.id="msrch";sr.href="#search";sr.setAttribute("aria-label","search");sr.innerHTML=SRCH;
 hd.appendChild(sr);hd.appendChild(pill)}
/* أيقونة البث في الشريط السفلي */
var lv=document.querySelector("#mnav a.lv2 i");if(lv)lv.innerHTML=LIVEI;
/* شريط التصنيفات العائم */
var ch=document.createElement("div");ch.id="mchips";document.body.appendChild(ch);
var CH=[["programs","programs","برامج"],["courses","courses","دروس"],["movies","movies","أفلام"],["live","liveTag","مباشر"]];
CH.forEach(function(x){var a=document.createElement("a");a.href="#"+x[0];a.dataset.k=x[1];ch.appendChild(a)});
var fvc=document.createElement("a");fvc.className="fv";fvc.href="#";fvc.onclick=function(e){e.preventDefault();openFav()};ch.appendChild(fvc);
function labels(){var p=g("mpill");if(p)p.querySelector("span").textContent=tr("liveTag","بث مباشر");fvc.innerHTML=HEART+"<span>"+tr("fav","المفضلة")+"</span>";
 CH.forEach(function(x,i){ch.children[i].textContent=tr(x[1],x[2])})}
labels();
new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});

/* المفضلة: تُحفظ في هذا الجهاز فقط */
var FK="agFav";
function favs(){try{var a=JSON.parse(localStorage.getItem(FK)||"[]");return Array.isArray(a)?a:[]}catch(e){return []}}
function saveF(a){try{localStorage.setItem(FK,JSON.stringify(a))}catch(e){}}
function fkey(s){return s.list?"l:"+s.list:s.id?"v:"+s.id:s.vid?"v:"+s.vid:"q:"+(s.q||s.t)}
function isFav(s){var k=fkey(s);return favs().some(function(f){return f.k===k})}
function toggleFav(s){var k=fkey(s),a=favs(),i=-1;a.forEach(function(f,j){if(f.k===k)i=j});
 if(i>-1){a.splice(i,1);saveF(a);return false}
 var t=(s.fixed&&!s.ot)?tr("show","المرصد"):s.t;
 a.unshift({k:k,t:t,list:s.list||null,id:s.id||null,q:s.q||null,n:s.n||0,img:s.cimg||s.img||(s.vid?"https://i.ytimg.com/vi/"+s.vid+"/hqdefault.jpg":"")});saveF(a);return true}
function say(m){try{var t=g("mtoast");if(!t){t=document.createElement("div");t.id="mtoast";document.body.appendChild(t)}t.textContent=m;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(function(){t.hidden=true},2500)}catch(e){}}
function openFav(){var o=g("favpanel");if(o)o.remove();
 var p=document.createElement("div");p.id="favpanel";p.dir=document.documentElement.dir||"rtl";
 p.style.cssText="position:fixed;inset:0;z-index:99998;background:#0e0f16;color:#fff;display:flex;flex-direction:column;font-family:inherit";
 var hd=document.createElement("div");hd.style.cssText="display:flex;align-items:center;justify-content:space-between;padding:calc(14px + env(safe-area-inset-top,0px)) 16px 12px;border-bottom:1px solid rgba(255,255,255,.1)";
 var h=document.createElement("b");h.style.fontSize="18px";h.textContent=tr("fav","المفضلة");
 var x=document.createElement("button");x.type="button";x.setAttribute("aria-label","close");x.textContent="\u00d7";x.style.cssText="background:none;border:0;color:#fff;font-size:30px;line-height:1;cursor:pointer;padding:0 6px";x.onclick=function(){p.remove()};
 hd.appendChild(h);hd.appendChild(x);p.appendChild(hd);
 var bx=document.createElement("div");bx.style.cssText="flex:1;overflow:auto;padding:12px 14px calc(20px + env(safe-area-inset-bottom,0px))";p.appendChild(bx);
 function draw(){var a=favs();bx.innerHTML="";
  if(!a.length){var e=document.createElement("div");e.style.cssText="padding:60px 20px;text-align:center;color:#9ea1b0;line-height:1.8";e.textContent="لا توجد عناصر في المفضلة بعد. اضغط زر القلب بجانب «شاهد الآن» لإضافة برنامج.";bx.appendChild(e);return}
  a.forEach(function(f){var r=document.createElement("div");r.style.cssText="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.07)";
   var im=document.createElement("div");im.style.cssText="flex:none;width:120px;aspect-ratio:16/9;border-radius:10px;background:#1a1c27 center/cover no-repeat;cursor:pointer";if(f.img)im.style.backgroundImage='url("'+f.img.replace(/["\\]/g,"")+'")';
   var tx=document.createElement("div");tx.style.cssText="flex:1;min-width:0;cursor:pointer";
   var t=document.createElement("b");t.style.cssText="font-size:14.5px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden";t.textContent=f.t;tx.appendChild(t);
   if(f.n){var m=document.createElement("small");m.style.color="#9ea1b0";m.textContent=f.n+" "+tr("videos","فيديو");tx.appendChild(m)}
   var d=document.createElement("button");d.type="button";d.setAttribute("aria-label","remove");d.innerHTML=HEART;d.style.cssText="flex:none;width:40px;height:40px;border:0;background:transparent;color:#ff4d6d;cursor:pointer";d.firstChild.style.cssText="width:22px;height:22px;fill:currentColor";
   var go=function(){if(typeof window.play==="function")window.play({t:f.t,list:f.list,id:f.id,q:f.q});};
   im.onclick=go;tx.onclick=go;
   d.onclick=function(){var b=favs().filter(function(z){return z.k!==f.k});saveF(b);draw();paintAll()};
   r.appendChild(im);r.appendChild(tx);r.appendChild(d);bx.appendChild(r)})}
 draw();document.body.appendChild(p)}
function paintAll(){document.querySelectorAll("#slides .sl .in .mc.favb").forEach(function(b){var s=b._s;if(!s)return;var on=isFav(s);b.classList.toggle("fav",on);b.setAttribute("aria-label",on?"remove from favorites":"add to favorites");b.setAttribute("aria-pressed",on?"true":"false")})}
function slideOf(inn){try{var sl=inn.closest(".sl"),all=Array.prototype.slice.call(g("slides").children),i=all.indexOf(sl);return (window.SLIDES||[])[i]||null}catch(e){return null}}
/* أزرار البانر الدائرية: مفضلة ومشاركة */
function deco(){document.querySelectorAll("#slides .sl .in").forEach(function(inn){
 if(inn.querySelector(".mhb"))return;var b=inn.querySelector(".btn");if(!b)return;
 var w=document.createElement("div");w.className="mhb";
 var s=document.createElement("button");s.type="button";s.className="mc";s.setAttribute("aria-label","share");s.innerHTML=SH;
 s.onclick=function(e){e.stopPropagation();var t=(inn.querySelector("h2")||{}).textContent||"قناة الغنّاء",u="https://alghanna-tv.pages.dev/";
  if(navigator.share)navigator.share({text:t+" | قناة الغنّاء المحلية بتريم",url:u}).catch(function(){});else window.open("https://wa.me/?text="+encodeURIComponent(t+"\n"+u),"_blank","noopener")};
 var n=document.createElement("button");n.type="button";n.className="mc favb";n.innerHTML=HEART;n._s=slideOf(inn);
 n.onclick=function(e){e.stopPropagation();var s2=n._s||slideOf(inn);if(!s2)return;n._s=s2;var on=toggleFav(s2);paintAll();say(on?"أُضيف إلى المفضلة":"أُزيل من المفضلة")};
 inn.insertBefore(w,b);w.appendChild(n);w.appendChild(b);w.appendChild(s);paintAll()})}
deco();var sl=g("slides");if(sl)new MutationObserver(function(){deco()}).observe(sl,{childList:true,subtree:true});
})();
