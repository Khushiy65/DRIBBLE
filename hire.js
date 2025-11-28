var but1=document.querySelectorAll(".but1");
var but2=document.querySelectorAll(".but2");
var tl= gsap.timeline();
// var img= document.querySelector(".elm img");
var but=document.querySelector("#nav button");
var x=0;
var y;
but.addEventListener("click",function(){
    window.location="project.html"
})
but1.forEach(element => {
    element.addEventListener('click', () => {
        if(x===0){
            x=1;
            element.style.backgroundColor=" rgb(153 27 27 / var(--tw-bg-opacity, 1))";
            element.innerHTML="hired"
            y=element;
        }
        else{
            alert("You Have Already Hired A Person")
        }
    });
});
tl.from("#nav",{
    y:"-100%",
    opacity:0,
    duration:0.5
});
tl.from("#hire",{
    opacity:0,
    duration:0.2
});
tl.from(".elm",{
    right:100,
    opacity:0,
    duration:0.5,
    stagger:0.1
});