
function pintar(elemento, color = 'green'){
    elemento.style.backgroundColor = color;
}


let ele = document.getElementById("ele1");


pintar(ele);


ele.addEventListener("click", function(){

    if (ele.style.backgroundColor === 'green') {
        pintar(ele, 'yellow');
    } 
   
    else {
        pintar(ele, 'green');
    }
});