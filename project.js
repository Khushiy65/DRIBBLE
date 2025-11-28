
var tl=gsap.timeline();
var zara=document.querySelector("#zara");
var gucci=document.querySelector("#gucci");
var armani=document.querySelector("#armaani");
var bal=document.querySelector("#balanciaga");
var view=document.getElementById("view");
var bo=document.querySelector(".bo button")
tl.from("#nav a",{
    opacity:0,
    y:-50,
    delay:0.3,
    duration:0.5,
    stagger:0.1,
})
gsap.from("#nav h3",{
    opacity:0,
    y:-50,
    delay:0.5,
    duration:0.5,
    stagger:0.2,
})
tl.from("#text h3",{
    opacity:0,
    x:-50,
    duration:0.7,
    stagger:0.2
})
tl.from("#images img",{
    opacity:0,
    x:50,
    duration:1,
    stagger:0.5,
    delay:-0.5,
    // rotate:"180deg"
})
tl.to("#page1last h1",{
    transform:"translateX(-80%)",
    opacity:1,
    scrollTrigger:{
        trigger:"#page1last",
        scroller:"body",
        start:"top 30%",
        scrub:2,
        pin:true
    }
})
zara.addEventListener("click",function(){
    window.location.href="https://www.zara.com/in/";
})
zara.style.cursor="pointer"
bal.addEventListener("click",function(){
    window.location.href="https://www.balenciaga.com/en-en"
})
bal.style.cursor="pointer"
armani.addEventListener("click",function(){
    window.location.href="https://www.armani.com/en-wx/"
})
armani.style.cursor="pointer"
gucci.addEventListener("click",function(){
    window.location.href="https://www.gucci.com/us/en/"
})
gucci.style.cursor="pointer"
// tl.from("#zara",{
//     opacity:0,
//     x:-50,
//     duration:2,
//     scrollTrigger:{
//         trigger:"#brands",
//         scroller:"body",
//         markers:true,
//         start:"top 40%"
//     }
// })
// tl.from("#gucci",{
//     opacity:0,
//     x:50,
//     duration:2,
//     scrollTrigger:{
//         trigger:"#brands",
//         scroller:"body",
//         markers:true,
//         start:"top 20%"
//     }
// })
gsap.from("#cloth img",{
    opacity:0,
    scale:0,
    stagger:0.35,
    duration:1,
    delay:0.2,
    scrollTrigger:{
        trigger:"#clothes",
        scroller:"body",
        start:"top 200%"
        }
})
gsap.from("#hire",{
    opacity:0,
    scale:0,
    transform:"translateX(-100%)",
    duration:1,
    scrollTrigger:{
        trigger:"#hire",
        scroller:"body",
    }
})
var trig=document.querySelector("#nav1 h3");
trig.style.cursor="pointer"
trig.addEventListener("click",function(){
    window.location.href=""
})
var kapde=document.querySelector("#clothes h4");
kapde.addEventListener("click",function(){
    window.location.href=""
});
view.addEventListener("click",function(){
    window.location="cart.html"
})
bo.addEventListener("click",function(){
    window.location="hire.html";
})