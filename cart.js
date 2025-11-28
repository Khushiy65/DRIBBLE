var tl=gsap.timeline();
var add=document.querySelectorAll(".add");
var no=document.querySelector("#cartno");
var rem=document.querySelectorAll(".rem");
var count=0;
var home=document.querySelector("#home");
tl.from("#home",{
    y:"-100%",
    opacity:0,
    duration:0.5
});
tl.from("#cart",{
    y:"-100%",
    opacity:0,
    duration:0.5
})
tl.from("#colo",{
    y:"-100%",
    opacity:0,
    duration:0.5
});
tl.from("#fran",{
    opacity:0,
    duration:0.5,
    scale:0
});
home.addEventListener("click",function(){
    window.location="project.html"
});
tl.from(".box",{
    opacity:0,
    scale:1.1,
    duration:0.3,
    stagger:0.2
});
add.forEach(element => {
    element.addEventListener('click', () => {
        count++;
        no.innerHTML=count;
    });
});
rem.forEach(element => {
    element.addEventListener('click', () => {
        if(count>0){
        count--;
        no.innerHTML=count;}
    });
});