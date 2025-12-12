


const counter = document.querySelector("#counter")
const btnone = document.querySelector("#btnincr")
const btntwo = document.querySelector("#btndecr")
const btnthree = document.querySelector("#btnreset")

const emoji1 = document.getElementById("emoji"); 



const emojis = {
  10: "🔥",
  20: "⚡",
  30: "😍",
  40: "🎉",
  50: "🙌",
  100: "🏆"  
};

let currenValue = 0;


function showEmoji() {
    if (emojis[currenValue]) {
        emoji1.innerHTML = emojis[currenValue];
    } else {
        emoji1.innerHTML = "";
    }
}


btnone.addEventListener("click", () => {
    currenValue++
    counter.innerHTML = currenValue

    if(currenValue === 10){
     counter.style.color= "red"
    }else if(currenValue === 20){
     counter.style.color= "red"
    }else if(currenValue === 30){
     counter.style.color= "red"
    }else if(currenValue === 40){
     counter.style.color= "red"
    }else if(currenValue === 50){
     counter.style.color= "red"
    }else if(currenValue === 100){
     counter.style.color= "red"
    }
    else{
        counter.style.color= "black"
    }

    showEmoji(); 
})



btntwo.addEventListener("click", () => {
    if(currenValue > 0){
        currenValue--
        counter.innerHTML = currenValue
    }

    if(currenValue === 10){
     counter.style.color= "red"
    }else if(currenValue === 20){
     counter.style.color= "red"
    }else if(currenValue === 30){
     counter.style.color= "red"
    }else if(currenValue === 40){
     counter.style.color= "red"
    }else if(currenValue === 50){
     counter.style.color= "red"
    }else if(currenValue === 100){
     counter.style.color= "red"
    }
    else{
        counter.style.color= "black"
    }

    showEmoji(); 
})


btnthree.addEventListener("click", () => {
    currenValue = 0
    counter.innerHTML = currenValue
    emoji1.innerHTML = "" 
})
