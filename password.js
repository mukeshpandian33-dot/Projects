function generatePassword(length) {
let password = "";
  let chars = "";
  if (document.getElementById("uppercase").checked) {
    let Capital="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    password+=Capital[(Math.floor(Math.random() * Capital.length))]
  }
  if (document.getElementById("lowercase").checked) {
    let lowercase="abcdefghijklmnopqrstuvwxyz";
    chars += "abcdefghijklmnopqrstuvwxyz";
    password+=lowercase[(Math.floor(Math.random() * lowercase.length))]
  }
  if (document.getElementById("numbers").checked) {
    let digit="0123456789";
    chars += "0123456789";
     password+=digit[(Math.floor(Math.random() * digit.length))]
  }
  if (document.getElementById("symbols").checked) {
    let special="!@#$%^&*";
    chars += "!@#$*";
    password+=special[(Math.floor(Math.random() * special.length))]
  }

  if(chars.length==0){
    return "Please select the condition"
  }

  console.log(chars);

  for (let i =password.length ; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }
    return password;
}




let resultshow=document.getElementById("result")
let rangevalue=document.getElementById("rangevalue");
let range=document.getElementById("range")

rangevalue.innerText=range.value
let strength=document.getElementById("strengthlevel")

range.addEventListener("input",(event)=>{
    rangevalue.innerText=range.value
})
document.getElementById("submit").addEventListener("click",()=>{
    let length=range.value
    console.log(length)
    let result=generatePassword(length)
    console.log(result)
    resultshow.innerText=result;

    let score = 0;

if (result.length >= 8){
  score += 1;
} 
if (result.length >= 12){ 
  score += 1;
}
if (/[a-z]/.test(result)) { 
  score += 1;
}
if (/[A-Z]/.test(result)){ 
  score += 1;
}
if (/[0-9]/.test(result)){ 
  score += 1;
}
if (/[^A-Za-z0-9]/.test(result)) { 
  score += 1;
}

if (score <= 2) {
    console.log("Weak");
    strength.innerText="WEAK"
} else if (score <= 4) {
    console.log("Medium");
     strength.innerText="MEDIUM"
} else {
    console.log("Strong");
    strength.innerText="STRONG"
}

})

let number=11
if(/[0-9]{2}/.test(result)){
  console.log("dhfgvghsvh")
}

function copyText() {
    navigator.clipboard.writeText(
        document.getElementById("result").innerText);
  ;
}