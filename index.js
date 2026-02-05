const text = "Hello World!";
const displayArea = document.getElementById('display-area');
const speedBtn = document.getElementById('speed-btn');
const speedVal = document.getElementById('speed-val');

let index = 0;
let speed = 1000;
let timer = null;

function runLogic() {
    
    clearInterval(timer);

    timer = setInterval(() => {
        if (index < text.length) {
            displayArea.textContent += text[index];
            index++;
        } else {
            displayArea.textContent = "";
            index = 0;
        }
    }, speed);
}

speedBtn.addEventListener('click', () => {
    if (speed > 50) {
        speed = speed-100; 
    }
    console.log(speed);
   
    runLogic();
});

runLogic();


// const text = "Hello World!";
// const displayArea = document.getElementById('display-area');
// const speedBtn = document.getElementById('speed-btn');
// const frameValDisplay = document.getElementById('frame-val');

// let index = 0;
// let framesPerLetter = 30; 
// let frameCounter = 0;

// function animate() {
//     frameCounter++;

//     if (frameCounter >= framesPerLetter) {
//         if (index < text.length) {
//             displayArea.textContent += text[index];
//             index++;
//         } else {
          
//             displayArea.textContent = "";
//             index = 0;
//         }
//         frameCounter = 0; 
//     }

//     requestAnimationFrame(animate);
// }

// speedBtn.addEventListener('click', () => {
//     if (framesPerLetter > 2) {
//         framesPerLetter -= 4; 
//     }
//     frameValDisplay.textContent = framesPerLetter;
// });

// animate();