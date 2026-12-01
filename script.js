const reveals=document.querySelectorAll(".reveal");
const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("show");revealObserver.unobserve(entry.target);}});},{threshold:.12});
reveals.forEach(item=>revealObserver.observe(item));
const sections=[...document.querySelectorAll("main section[id]")],navLinks=[...document.querySelectorAll(".nav-link")];
function updateNav(){const point=window.scrollY+window.innerHeight*.35;let current=sections[0]?.id;sections.forEach(section=>{if(point>=section.offsetTop)current=section.id;});navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")===`#${current}`));}
window.addEventListener("scroll",updateNav,{passive:true});updateNav();
const portrait=document.querySelector(".portrait-card");
if(portrait&&matchMedia("(pointer:fine)").matches){portrait.addEventListener("pointermove",e=>{const r=portrait.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;portrait.style.transform=`perspective(900px) rotateX(${y*-4}deg) rotateY(${x*5}deg)`;});portrait.addEventListener("pointerleave",()=>portrait.style.transform="");}
const lightbox=document.getElementById("lightbox"),lightboxImage=document.getElementById("lightbox-image"),lightboxVideo=document.getElementById("lightbox-video"),lightboxCaption=document.getElementById("lightbox-caption");
function openPreview(element){const src=element.dataset.lightbox;if(!src)return;lightboxImage.src=src;lightboxCaption.textContent=element.querySelector("h3")?.textContent||"Preview gambar";const video=element.dataset.video;lightboxVideo.hidden=!video;lightboxVideo.href=video||"#";lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");}
function closePreview(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");lightboxImage.src="";}
document.querySelectorAll("[data-lightbox]").forEach(element=>{element.addEventListener("click",()=>openPreview(element));if(element.getAttribute("role")==="button"){element.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openPreview(element);}});}});
document.querySelectorAll("[data-close-lightbox]").forEach(el=>el.addEventListener("click",closePreview));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePreview();});
const toggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  toggle.textContent = "🌙";
}

toggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  const light = document.body.classList.contains("light-mode");

  toggle.textContent = light ? "🌙" : "☀️";

  localStorage.setItem(
    "theme",
    light ? "light" : "dark"
  );
});