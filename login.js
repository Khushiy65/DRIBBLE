var tl=gsap.timeline();
tl.from("#box h1",{
    y:-100,
    duration:1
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
tl.from("#sign h2",{
    opacity:0,
    scale:0,
    duration:0.3,
})
var sign = document.querySelector("#sign h2");
sign.addEventListener("click", function () {
    window.location.href = "sign.html"
});
var log = document.querySelector("#submit1");
log.addEventListener("click", function () {
    var tex = document.querySelector("#tex").value;
var pas = document.querySelector("#pas").value;
    if (tex === '' || pas === '') {
        alert("FILL UNFILLED DATA");
    }
    else {
        window.location.href = "project.html"
    }
})
