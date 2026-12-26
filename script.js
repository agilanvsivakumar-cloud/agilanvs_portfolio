const secs=[...document.querySelectorAll("section")];
nav.innerHTML=secs.map(s=>`<a href="#${s.id}">${s.id[0].toUpperCase()+s.id.slice(1)}</a>`).join("");
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);setTimeout(()=>e.target.classList.remove("reveal","in"),1600)}}),{threshold:.08});
document.querySelectorAll("h2,.prose,.card,.row,.tl li,.item,.proj,.words p").forEach(el=>{el.classList.add("reveal");io.observe(el)});
let cur;
function onScroll(){
let id=secs[0].id;secs.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)id=s.id});
const max=document.documentElement.scrollHeight-innerHeight;
if(scrollY>=max-4)id="contact";
bar.style.transform=`scaleX(${max?scrollY/max:0})`;
if(id!==cur){cur=id;[...nav.children].forEach(a=>{const on=a.hash==="#"+id;a.classList.toggle("on",on);if(on)nav.scrollTo({left:a.offsetLeft-nav.clientWidth/2+a.clientWidth/2,behavior:"smooth"})})}
if(!still&&scrollY<innerHeight*1.3)stage.style.transform=`translateY(${scrollY*.12}px) rotateY(${-scrollY*.03}deg)`;
}
addEventListener("scroll",onScroll,{passive:true});onScroll();
if(!still&&matchMedia("(hover:hover)").matches)document.querySelectorAll(".card").forEach(c=>{
c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg) translateZ(10px)`};
c.onpointerleave=()=>c.style.transform="";
});
document.querySelectorAll(".cert").forEach(f=>{const open=()=>{const i=f.querySelector("img");big.src=i.src;big.alt=i.alt;box.showModal()};f.onclick=open;f.onkeydown=e=>{if(e.key==="Enter")open()}});
box.onclick=()=>box.close();
