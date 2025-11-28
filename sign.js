var tl=gsap.timeline();
tl.from("#box h1",{
    y:-100,
    duration:0.7
})
tl.from("#tex1",{
    x:-100,
    duration:0.3,
    opacity:0
})
tl.from("#tex",{
    x:100,
    duration:0.3,
    opacity:0

})
tl.from("#pas",{
    x:-100,
    duration:0.3,
    opacity:0
})
tl.from("#submit1",{
    opaciy:0,
    scale:0,
    duration:0.3
})

var log = document.querySelector("#submit1");
log.addEventListener("click", function () {
    var tex = document.querySelector("#tex").value;
var pas = document.querySelector("#pas").value;
var tex1=document.querySelector("#tex1");
    if (tex === '' || pas === ''||tex1==='') {
        alert("FILL UNFILLED DATA");
    }
    else {
        window.location.href = "project.html"
    }
})
