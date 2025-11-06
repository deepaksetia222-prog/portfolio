let box= document.querySelectorAll(".tic");
let restart=document.querySelector("#re");
let chanceo=true;
let gameover=false;

let msg=document.querySelector(".ms");
let rsg=document.querySelector(".rs");
let newbtn=document.querySelector(".new");


const Winningsquence=[
    [0,1,2],
    [0,4,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
    
];

box.forEach(tic => {
    tic.addEventListener("click", ()=>{
        console.log("box was click");
        if (gameover) return;

        if(chanceo){
            tic.innerHTML="o";
            chanceo=false;
            tic.dis

        }else{
            tic.innerHTML="x";
            chanceo=true;
        }
        tic.disabled=true;
        
        winnercheck();
        
        
    


    });
    
});
const showwinner=(winner)=>{
    rsg.innerHTML=`congratulation is ${winner}`;
    msg.classList.remove("hide");
}

  
winnercheck=()=>{
    for(partten of Winningsquence){
        let pos1=box[partten[0]].innerHTML;
        let pos2= box[partten[1]].innerHTML;
        let pos3= box[partten[2]].innerHTML;
        if(pos1!="" && pos2!=""&& pos3!=""){
            if(pos1===pos2&&pos2===pos3){
                console.log("winner",pos1)
                showwinner(pos1);
                disableAllBoxes();
      return;
            }

        }


    }
       

}
if ([...box].every((tic) => tic.innerHTML !== "")) {{
    rsg.innerHTML = "It's a draw!";
    msg.classList.remove("hide");
    gameOver = true; 
  }};

// Disable all boxes when the game ends
const disableAllBoxes = () => {
  box.forEach((tic) => {
    tic.style.pointerEvents = "none";
  });
};
// Restart game logic
restart.addEventListener("click", () => {
    location.reload(); // Reloads the page to reset the game
  });
  
  // New game logic
  newbtn.addEventListener("click", () => {
    location.reload(); // Reloads the page to start a new game
  });


