

//     let name=document.getElementById("name").
//     value;
//     let pat=/^[a-z]{6}a$/
//     pat
//     if(name==''||name ==null)
//     {
//         alert("Name cant be empty");
//         return false;
//     }
//     if(name.length<7)
//     {
//         alert("name is too short");
//         return false;
//     }
//     if(!pat.test(name))
//     {
//         alert("name cant match the pattern");
//         return false;
//     }
let form = document.getElementById("form");

let name = document.getElementById("name");
let email = document.getElementById("email");
let password = document.getElementById("password");
let phone = document.getElementById("phone");
let confirmPassword = document.getElementById("confirmPassword");

name.onkeyup = function () {
    if (!/^[A-Za-z]{2,20}$/.test(name.value)) {
        document.getElementById("name-error").textContent = "Invalid Name";
    } else {
        document.getElementById("name-error").textContent = "";
    }
};

email.onkeyup = function () {
    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email.value)) {
        document.getElementById("email-error").textContent = "Invalid Email";
    } else {
        document.getElementById("email-error").textContent = "";
    }
};

password.onkeyup = function () {
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password.value)) {
        document.getElementById("password-error").textContent =
            "Password must contain at least 8 characters, one uppercase, one lowercase and one number.";
    } else {
        document.getElementById("password-error").textContent = "";
    }
};

phone.onkeyup = function () {
    if (!/^\d{10}$/.test(phone.value)) {
        document.getElementById("phone-error").textContent = "Invalid Phone Number";
    } else {
        document.getElementById("phone-error").textContent = "";
    }
};