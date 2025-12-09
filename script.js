const navbtn = document.querySelector(".sec2btn")
const dd1 = document.querySelector(".dd1")
const navbtn2 = document.querySelector(".sec2btn2")
const dd2 = document.querySelector(".dd2")
const navbtn3 = document.querySelector(".sec2btn3")
const dd3 = document.querySelector('.dd3')
const navbtn4 = document.querySelector(".sec2btn4")

navbtn.addEventListener("click",()=>{

    dd1.style.display = "block"
    dd3.style.display = "none"
    dd2.style.display = "none"


})

navbtn2.addEventListener("click",()=>{

    dd2.style.display = "block"
    dd1.style.display = "none"
    dd3.style.display = "none"

})

navbtn3.addEventListener("click",()=>{

    dd3.style.display = "block"
    dd2.style.display = "none"
    dd1.style.display = "none"

})

navbtn4.addEventListener("click",()=>{

    dd3.style.display = "none"
    dd2.style.display = "none"
    dd1.style.display = "none"

})