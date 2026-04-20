function register() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if(name === "" || email === "" || password === ""){
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem("name", name);
  localStorage.setItem("email", email);
  localStorage.setItem("password", password);

  alert("Registration Successful!");
  window.location = "index.html";
}

function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let storedEmail = localStorage.getItem("email");
  let storedPassword = localStorage.getItem("password");

  if(email === storedEmail && password === storedPassword){
    window.location = "dashboard.html";
  } else {
    alert("Invalid Credentials");
  }
}

function logout(){
  window.location = "index.html";
}

if(document.getElementById("userData")){
  let name = localStorage.getItem("name");
  let email = localStorage.getItem("email");

  document.getElementById("userData").innerHTML =
    "Name: " + name + "<br>Email: " + email;
}