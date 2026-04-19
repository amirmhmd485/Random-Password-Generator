// code

const generateBtn = document.getElementById("btn");
const passwordValue = document.querySelector(".content");
const p = document.querySelector("p");
let letters = "qwertyuiop[]';lkjhgfdsazxcvbnm,./123456789+-*/0.!@#$%^&*()~QWERTYUIOP[]';LKJHGFDSAZXCVBNM,./";

function generatePassword(){
    let password = "";
    for(let i = 0 ; i < 14 ; i++){
        password +=  letters[Math.floor(Math.random() * letters.length)];
    }
    p.innerHTML = password;
}
generateBtn.addEventListener("click" , generatePassword);

