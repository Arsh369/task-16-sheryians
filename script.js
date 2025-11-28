const body = document.querySelector("body");
const img = document.querySelector("img");
body.addEventListener("mousemove",function(dets){
    img.style.opacity = "1";
    img.style.top = dets.y+"px";
    img.style.left = dets.x+"px";
}) 
body.addEventListener("mouseleave",function(){
    img.style.opacity = "0";
}) 