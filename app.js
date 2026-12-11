(function(){
var HASH="b33a7a17c724449814ee6e8f12fa37c4510fe1ae334f2b70d5b5fdc3d402b006",KEY="tb_portfolio_ok";
var body=document.body,gate=document.getElementById("gate"),site=document.getElementById("site");
function unlock(){body.classList.add("unlocked");body.classList.remove("locked");site.hidden=false;gate.setAttribute("aria-hidden","true")}
function lock(){sessionStorage.removeItem(KEY);var u=new URL(location.href);u.searchParams.delete("preview");u.hash="";location.replace(u.toString())}
async function sha(t){var b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")}
var q=new URLSearchParams(location.search);
if(q.get("preview")==="1"||sessionStorage.getItem(KEY)==="1")unlock();else setTimeout(function(){document.getElementById("pw").focus()},50);
document.getElementById("gate-form").addEventListener("submit",async function(e){e.preventDefault();var v=document.getElementById("pw").value;var err=document.getElementById("gate-err");
 if(!window.crypto||!crypto.subtle){err.textContent="このブラウザでは開けません（HTTPSでアクセスしてください）";return}
 if(await sha(v)===HASH){sessionStorage.setItem(KEY,"1");err.textContent="";unlock();window.scrollTo(0,0)}else{err.textContent="パスワードが違います";}});
document.getElementById("lock").onclick=lock;document.getElementById("lock2").onclick=lock;
// filter
var fb=document.querySelectorAll(".filters button"),cards=document.querySelectorAll(".card");
fb.forEach(function(b){b.addEventListener("click",function(){fb.forEach(function(x){x.classList.remove("on")});b.classList.add("on");var f=b.dataset.f;cards.forEach(function(c){c.hidden=!(f==="all"||c.dataset.cat===f)})})});
// modal
var modal=document.getElementById("modal"),data={};(window.INDEX||[]).forEach(function(x){data[x.no]=x});
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function show(x,i){var mm=document.getElementById("mmedia");mm.className="m-media"+(x.fit==="book"?" book":"");
 if(x.imgs){var im=x.imgs[i];mm.innerHTML='<img src="'+im[0]+'" alt="'+esc(im[1])+'"><span class="m-cap">'+esc(im[1])+'</span>'}
 else mm.innerHTML='<div class="ph"><span class="ph-k">IMAGE TO BE REPLACED</span><span class="ph-t">'+esc(x.ph)+'</span></div>';
 var th=document.getElementById("mthumbs");th.innerHTML="";
 if(x.imgs&&x.imgs.length>1)x.imgs.forEach(function(m,j){var b=document.createElement("button");b.className=j===i?"on":"";b.innerHTML='<img src="'+m[0]+'" alt="">';b.onclick=function(){show(x,j)};th.appendChild(b)})}
cards.forEach(function(c){c.addEventListener("click",function(){var x=data[c.dataset.no];show(x,0);
 document.getElementById("mno").textContent=x.no;document.getElementById("mtitle").textContent=x.title;document.getElementById("msub").textContent=x.sub;document.getElementById("mdesc").textContent=x.desc;
 document.getElementById("mlink").innerHTML=x.link?'<a href="'+x.link[1]+'" target="_blank" rel="noopener">'+esc(x.link[0])+' ↗</a>':"";
 modal.hidden=false;document.body.style.overflow="hidden"})});
function close(){modal.hidden=true;document.body.style.overflow=""}
document.getElementById("mclose").onclick=close;modal.addEventListener("click",function(e){if(e.target===modal)close()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
})();