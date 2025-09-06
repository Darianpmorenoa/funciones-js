
let divs = document.querySelectorAll('div');

divs.forEach(function(div) {

    const originalColor = div.style.backgroundColor;

    div.addEventListener('click', function(event) {
      
        let clickedElement = event.target;

        
        if (clickedElement.id !== 'key') {
            if (clickedElement.style.backgroundColor === 'black') {
                
                clickedElement.style.backgroundColor = originalColor;
            } else {
           
                clickedElement.style.backgroundColor = 'black';
            }
        }
    });
});

let colorGlobal = "";
let keyDiv = document.getElementById("key");

function crearDiv(color) {
    let nuevoDiv = document.createElement('div');
    nuevoDiv.style.width = '200px';
    nuevoDiv.style.height = '200px';
    nuevoDiv.style.backgroundColor = color;
    document.body.appendChild(nuevoDiv);
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'a') {
        colorGlobal = 'pink';
        keyDiv.style.backgroundColor = colorGlobal;
    } else if (event.key === 's') {
        colorGlobal = 'orange';
        keyDiv.style.backgroundColor = colorGlobal;
    } else if (event.key === 'd') {
        colorGlobal = 'lightblue';
        keyDiv.style.backgroundColor = colorGlobal;
    } else if (event.key === 'q') {
        crearDiv('purple');
    } else if (event.key === 'w') {
        crearDiv('gray');
    } else if (event.key === 'e') {
        crearDiv('brown');
    }
});