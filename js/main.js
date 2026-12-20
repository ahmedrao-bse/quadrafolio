// Scroll reveal, counters, project filters, particle background
// Use your own project pictures listed in js/project-images.js (otherwise the built-in illustration stays)
document.querySelectorAll("img[data-slug]").forEach(i=>{const f=typeof PROJECT_IMAGES!=="undefined"&&PROJECT_IMAGES[i.dataset.slug];if(f)i.src=i.dataset.base+f});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
 const t=+e.target.dataset.count;let i=0;const s=()=>{e.target.textContent=Math.min(++i,t);if(i<t)setTimeout(s,120)};s()}));
document.querySelectorAll("[data-count]").forEach(el=>cio.observe(el));
document.querySelectorAll(".fb").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll(".fb").forEach(x=>x.classList.toggle("on",x===b));
 document.querySelectorAll(".pc").forEach(c=>c.classList.toggle("hide",b.dataset.f!=="all"&&c.dataset.cat!==b.dataset.f))}));
(()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 const c=document.getElementById("bg"),x=c.getContext("2d");let w,h;
 const r=()=>{w=c.width=innerWidth;h=c.height=innerHeight};r();addEventListener("resize",r);
 const n=innerWidth<700?25:55,p=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,v:.1+Math.random()*.3,s:1+Math.random()*1.5}));
 (function f(){x.clearRect(0,0,w,h);x.fillStyle="rgba(212,175,55,.45)";
  p.forEach(q=>{q.y-=q.v;if(q.y<0){q.y=h;q.x=Math.random()*w}x.beginPath();x.arc(q.x,q.y,q.s,0,6.3);x.fill()});requestAnimationFrame(f)})()})();
