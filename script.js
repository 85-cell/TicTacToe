// const boxes = document.querySelectorAll('.box');
// const resetBtn = document.getElementById('resetBtn');
// const para = document.querySelector('.para');
// const newgame = document.querySelector('.newgame');

// let turnO = true;

// const winPatterns = [
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,5,8],
//     [2,4,6],
//     [3,4,5],
//     [6,7,8]
// ]

// const resetGame = () => {
//     turnO = true;
//     enableBoxes();
// }
// function disable() {
//     for(let box of boxes) {
//         box.disabled = true;
//     }
// }

// const enableBoxes = () => {
//     for(let box of boxes) {
//         box.disabled = false;
//         box.innerText = '';
//     }
// }

// boxes.forEach(box => {
//     box.addEventListener('click', () => {
//         console.log('Box was clicked');
//         if(turnO === true) {
//         //    console.log('O');
//            turnO = false;
//            box.innerHTML = 'O';
//            box.style.color = 'red';
//         } else if(turnO === false) {
//             // console.log('X');
//             turnO = true;
//             box.innerHTML = 'X';
//             box.style.color = 'black';
//         }
//         box.disabled = true;
//         checkWinner();
//     });
// });

// const showWinner = (winner) => {
//     para.innerHTML =  `${winner}`
//     disable();
// }

// const checkWinner = () => {
//     for(let pattern of winPatterns) {
//         // console.log(boxes[patterns[0]].innerText,boxes[patterns[1]].innerText,boxes[patterns[2]].innerText);
//         let pos1Val = boxes[pattern[0]].innerText;
//         let pos2Val = boxes[pattern[1]].innerText;
//         let pos3Val = boxes[pattern[2]].innerText;

//         if(pos1Val != "" && pos2Val != "" && pos3Val != "") {
//             if(pos1Val === pos2Val && pos2Val === pos3Val) {
//               console.log('Winner', pos1Val);
//               showWinner(pos1Val);
//             //   disable();
//         }
//     }
// } 
// };

// newgame.addEventListener('click', () => {
//     resetGame();
//     para.innerHTML = "";
// });
// resetBtn.addEventListener('click', () => {
//     resetGame();
//     para.innerHTML = "";
// });

