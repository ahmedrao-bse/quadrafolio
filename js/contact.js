// Contact form: validation + Netlify Forms submission (honest status messages)
const f=document.querySelector("form"),st=document.getElementById("status");
f.addEventListener("submit",async e=>{
 e.preventDefault();st.textContent="";let ok=true;
 f.querySelectorAll("input[name],textarea").forEach(el=>{
  if(el.name==="bot-field"||el.name==="form-name")return;
  const v=el.value.trim();let m="";
  if(!v)m="This field is required.";
  else if(el.name==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))m="Enter a valid email address, like name@example.com.";
  el.classList.toggle("bad",!!m);el.parentElement.querySelector(".err").textContent=m;if(m)ok=false});
 if(!ok){st.textContent="Please fix the errors above.";return}
 try{const r=await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(new FormData(f)).toString()});
  if(!r.ok)throw 0;st.textContent="Thank you. Your message was sent.";f.reset()}
 catch{st.textContent="Your message could not be sent. The form only works once the site is deployed on Netlify."}});
