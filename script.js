// JavaScript - Medium

// Create functionality for a countdown timer that counts down from 10 seconds to zero using JavaScript
let timer=document.querySelector("#timer");

let t=10;

 
setInterval(()=>{
    if(t===-1){
        timer.innerHTML="Time's up!";
        return;
    }else if(t<10){
     timer.innerHTML="00:0"+(t);
    }else{
        timer.innerHTML="00:"+(t);
    }
    
    t--;
},1000);