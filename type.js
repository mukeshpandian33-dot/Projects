debugger;
var responseData;
let difficulty = "easy";
let timeLeft = 60;
let totalTyped = 0;
let correctTyped = 0;
let accuracy=100;
let totalword=0;
let passages="";
let flag=0;
let num=0;







const textContainer =document.getElementById("textContainer");
const typingInput =document.getElementById("typingInput");
const overlay =document.querySelector(".overlay");
const startBtn =document.getElementById("startBtn");
const restartBtn =document.getElementById("restartBtn");
const result =document.getElementById("result");
const wpmElement =document.getElementById("wpm");
const accuracyElement =document.getElementById("accuracy");
const timeElement =document.getElementById("time");
const bestWpmElement = document.getElementById("bestWpm");
const high=document.getElementById("Highscore")

startBtn.addEventListener("click",(event)=>{
    overlay.classList.add("display")
    document.getElementById("finalAccuracy").innerText="100%";
    num=0;
    flag=0;
    correctTyped=0
    timeLeft=60
    totalword=0
    displayText()
    startTimer(timeLeft)
})
restartBtn.addEventListener("click",(event)=>{
    num=0;
    totalTyped=0;
     accuracyElement.innerText=100+"%"
    result.classList.add("display")
    overlay.classList.remove("display")
})

document.querySelector(".restart-btn1").addEventListener("click",(event)=>{
    num=0;
    totalTyped=0;
    document.getElementById("time").innerText=60
    clearInterval(time)
     accuracyElement.innerText=100+"%"
    result.classList.add("display")
    overlay.classList.remove("display")
})

const difficulty1=document.querySelectorAll(".difficulty")
difficulty1.forEach((button)=>{
    button.addEventListener("click",()=>{
        difficulty1.forEach(b => b.classList.remove("active"))
        button.classList.add("active")
      
    })
})


document.addEventListener("keydown",(event)=>{
    if (flag==0){

                    if(event.key==="Backspace" || event.key==="Shift"){
                        event.preventDefault()
                    }
                    else{
                        num+=1;
                        totalTyped+=1
                    const characters = textContainer.querySelectorAll(".character");
                    characters.forEach(function(char,index){
                        
                        index++;
                        if (index===num){
                            if(event.key==char.innerText){
                                char.classList.add("correct")
                                correctTyped+=1;
                                if (char.innerText==" "){
                                totalword+=1;
                            }
                            }
                            else{
                                char.classList.add("wrong")
                            }
                        }
                        if (totalTyped>0){
                        accuracyElement.innerText=Math.round((correctTyped/totalTyped)*100)+"%"
                    }
                    else{
                        accuracyElement.innerText=100+"%"
                    }
                    })

                }
            }
})




// typingInput.addEventListener("input",()=>{
//    text=typingInput.value;
//     const characters = textContainer.querySelectorAll(".character");
//     totalword=0;
//     totalTyped=text.length;
//     correctTyped=0
//     characters.forEach(function(char,index){
        
//         char.classList.remove("correct", "wrong")
//         if (index<text.length){
//             if(text[index]===char.innerText){
//                 char.classList.add("correct")
//                 correctTyped+=1;
//                 if (char.innerText==" "){
//                 totalword+=1;
//             }
//             }
//             else{
//                 char.classList.add("wrong")
//             }
//         }
//          if (totalTyped>0){
//         accuracyElement.innerText=Math.round((correctTyped/totalTyped)*100)+"%"
//     }
//     else{
//         accuracyElement.innerText="100%"
//     }
//     })
   
            
// })

function getTasks() {
    let xhttp = new XMLHttpRequest();
    xhttp.open("GET", "data.json", true);
    xhttp.onload = function() {
        if (xhttp.status === 200) {
            responseData = JSON.parse(this.responseText);
            localStorage.setItem("Typedata",JSON.stringify(responseData))
            data = JSON.parse(localStorage.getItem("Typedata"));
            
        }
    };
    xhttp.send();
}

getTasks()

function getDataFromStorage() {
    let data = JSON.parse(
        localStorage.getItem("Typedata")
    );
    return data;
}
let dataessy=getDataFromStorage().easy



function displayText() {
   const select=document.querySelector(".active").value
    if(select=="easy"){
        passages = responseData.easy;
    }
    else if(select=="hard"){
        passages = responseData.hard;
    }
    else{
         passages = responseData.medium

    }
    
    textContainer.innerHTML="";
    let randomIndex =
        Math.floor(Math.random() * passages.length);

    let text =
        passages[randomIndex].text;

     for (let i = 0; i < text.length; i++) {
                const span =
                document.createElement("span");
                span.classList.add("character");
                span.textContent = text[i];
                textContainer.appendChild(span);

            }
    return(text.length)
}



function getRandomText() {

            let passages=getDataFromStorage() 
            const list = passages[difficulty];
            const randomIndex = Math.floor(Math.random() * list.length);
            return list[randomIndex];

        }


        function startTimer(){
            time = setInterval(()=>{

                timeLeft-=1;
                if (timeLeft==0){
                timeLeft=60
                if(totalword>high.innerText){
                    high.innerText=totalword;
                }
                document.getElementById("finalWpm").innerText=totalword;
                console.log(correctTyped/totalTyped)
                if(isNaN(correctTyped/totalTyped)){
                     document.getElementById("finalAccuracy").innerText=0+"%";
                }
                else{
                    
                       document.getElementById("finalAccuracy").innerText=Math.round((correctTyped/totalTyped)*100)+"%"
                }
                
                result.classList.remove("display")
                flag=1
                clearInterval(time)
            }
               
                
                document.getElementById("time").innerText=timeLeft;
            },1000)
            
        }
