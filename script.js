function login(){

let user = document.getElementById("username").value;
let pass = document.getElementById("password").value;

if(user === "JoashManicum" && pass === "07/10/02"){

document.getElementById("loginPage").style.display = "none";
document.getElementById("mainPage").style.display = "block";

document.getElementById("music").play();

}else{
document.getElementById("error").innerHTML = "Wrong Username or Password";
}

}