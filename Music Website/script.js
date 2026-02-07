const menutoggle=document.getElementsByClassName("menu-toggle")[0];
const navlinks=document.querySelector(".nav-links");
menutoggle.addEventListener("click",()=>{
    navlinks.classList.toggle('active');
})
