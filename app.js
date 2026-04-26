let time = document.querySelector(".time")
let second = 0;
let minuts = 0;
let houer = 0;
let relevent;






function start(){
// console.log("stert");
   second++
   if (second == 60) {
     second = 0
      minuts++    
    }
     if (minuts = 60){
        minuts = 0;
        houer++
     }
    
   time.innerHTML = `${houer} ${minuts} ${second}`
}

function stop(){
    // console.log("stop");
    
}

function reset(){
    // console.log("rest");
    
}