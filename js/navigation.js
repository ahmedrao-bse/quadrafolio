// Mobile menu + smooth page-leave transition
const b=document.querySelector(".burger"),n=document.getElementById("menu");
b.addEventListener("click",()=>{const o=n.classList.toggle("open");b.setAttribute("aria-expanded",o)});
document.querySelectorAll("a[href]").forEach(a=>a.addEventListener("click",e=>{
 const h=a.getAttribute("href");if(h.startsWith("#")||h.startsWith("http")||e.ctrlKey||e.metaKey||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 e.preventDefault();document.body.classList.add("leave");setTimeout(()=>location.href=a.href,220)}));
addEventListener("pageshow",()=>document.body.classList.remove("leave"));
