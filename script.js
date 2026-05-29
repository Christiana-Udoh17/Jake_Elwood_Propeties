let closeMenu= document.getElementById("hamburgerClose")
let openMenu= document.getElementById("hamburgerOpen")
let mobileMenu=document.getElementById("mobileMenu")
let btnEl= document.getElementById("contactBtn")


closeMenu.addEventListener("click", function handleMenu(){
   mobileMenu.classList.add("mobile-nav");
    openMenu.style.display = "block";
    closeMenu.style.display = "none";  
    })
    openMenu.addEventListener("click", function handleMenu(){   
    mobileMenu.classList.remove("mobile-nav");
    openMenu.style.display = "none";
    closeMenu.style.display = "block";
    
})