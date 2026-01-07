
// Create a function to generate a random number for the index
//Generate a for loop for creating a password
// 15 character long passwords

const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let pwdLength = 20;

let pwdOneEl = document.querySelector("#pwd-one");
let pwdTwoEl = document.querySelector("#pwd-two");
let generateBtnEl = document.querySelector(".generateBtn")

function randomNUm () {
    return Math.floor(Math.random() * characters.length + 1);
}

function getPassword (num) {
    let password = '';
    for(let i = 0; password.length < num; i++ ){
        password += characters[randomNUm()];
    }
    return password;
}


// when the generate passwords button is clicked
// run get password function to get the passwors
// add the new passwords to the page
generateBtnEl.addEventListener("click", function(){
    pwdOneEl.textContent = getPassword(pwdLength)
    pwdTwoEl.textContent = getPassword(pwdLength)
})

pwdOneEl.addEventListener("click", function() {
    navigator.clipboard.writeText(pwdOneEl.innerText)
    // copies the text but doesnt have any alert to let the user know
})

pwdTwoEl.addEventListener("click", function() {
    navigator.clipboard.writeText(pwdTwoEl.innerText)
})

//console.log(getPassword(pwdLength))