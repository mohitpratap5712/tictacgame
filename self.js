let boxes = document.querySelectorAll(".box")
let reset = document.querySelector(".reset")
let message = document.querySelector(".msg")
let turnX = true;

const winningpattern = [
[0,1,2],
[0,3,6],
[0,4,8],
[1,4,7],
[2,5,8],
[2,4,6],
[3,4,5],
[6,7,8],
];

const msgg = (winner)=>{
  message.classList.remove("remove");
   message.innerHTML=`CONGRATULATIONS <strong>${winner} </strong>ON WINNING THIS GAME`
}

const winnerr = ()=>{
    for(pattern of winningpattern){
        let val1= boxes[pattern[0]].innerHTML;
        let val2= boxes[pattern[1]].innerHTML;
        let val3= boxes[pattern[2]].innerHTML;
        if (val1 !=""&& val2 != ""&& val3 != ""){
            if(val1===val2&&val2===val3){
                msgg(val1);
            
            }
            
    

        }

        }
    }
const resett = ()=>{
    reset.addEventListener('click',() => {
   boxes.forEach(box =>{
    box.innerHTML="";
    box.disabled=false;
    message.classList.add("remove")
})
    })
}
boxes.forEach(box =>{
    box.addEventListener('click',()=>{
     if(turnX){
        box.innerHTML="X";
        turnX=false;

     }
     else{
        box.innerHTML="O";
        turnX=true;
     }
     box.disabled=true;
     winnerr();
     
    })
})
resett();