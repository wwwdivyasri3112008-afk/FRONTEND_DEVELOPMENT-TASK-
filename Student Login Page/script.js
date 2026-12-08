
function validateLogin() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "divya" && password === "1234") {

        document.getElementById("message").innerHTML =
        "Login Successful! Welcome Divya.";

        document.getElementById("message").style.color = "green";

        
    } else {

        document.getElementById("message").innerHTML =
        "Incorrect Username or Password.";

        document.getElementById("message").style.color = "red";
    }

    return false;
}
