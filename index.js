function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "Erol" && password === "123") {
        alert("Login Successful!");
        window.location.href = "Page2.html";
        
    } else {
        alert("Incorrect Username or Password!");
    }
}

  