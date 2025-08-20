let boxes = document.querySelectorAll(".box");
let btn = document.querySelector("button");
let reset= document.querySelector(".reset");
let message= document.querySelector(".msg");
let turno = true;
const winningpattern=[
[0,1,2],
[0,3,6],
[0,4,8],
[1,4,7],
[2,5,8],
[2,4,6],
[3,4,5],
[6,7,8],
]
const msgfunc =(winner)=>{
    message.classList.remove("remove");
    message.innerHTML = `Congratulations <strong>${winner}</strong> for winning the game!`;
    // Optionally, disable all boxes after win
    boxes.forEach(box => box.disabled = true);
    
}
const checkwinner = () => {
    for (let pattern of winningpattern) {
        let val1 = boxes[pattern[0]].innerHTML;
        let val2 = boxes[pattern[1]].innerHTML;
        let val3 = boxes[pattern[2]].innerHTML;
        if (val1 !== "" && val2 !== "" && val3 !== "") {
            if (val1 === val2 && val2 === val3) {
                msgfunc(val1);
                resetGame();
            }
        }
    }
};
const resetGame = () => {
    boxes.forEach(box => {
        box.innerHTML = "";
        box.disabled = false;
       
    });
    turno = true;
};

reset.addEventListener('click', resetGame);
reset.addEventListener('click',()=>{
     message.classList.add("remove");
})

boxes.forEach(box => {
    box.addEventListener('click', () => {
        if (turno) {
            console.log("turn was of O");
            box.innerHTML = 'O';
            turno = false;
        } else {
            console.log("turn was of x ");
            box.innerHTML = 'X';
            turno = true;
        }
        box.disabled = true;
        
        checkwinner();
    });
});
