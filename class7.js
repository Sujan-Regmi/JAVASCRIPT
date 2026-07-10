// let button=document.querySelector('#btn');



// button.addEventListener('dblclick', () => {
//     alert('Button was clicked!');
// });
// const output = document.getElementById("output");

// output.addEventListener("mouseover", function () {
//     output.innerHTML = "Mouse is over the div!";
//     output.style.backgroundColor = "green";
// });


// output.addEventListener("mouseout", function () {
//     output.innerHTML = "Mouse is out of the div!";
//     output.style.backgroundColor = "red";
// });

// output.addEventListener("click", function () {
//     alert("Div clicked!");
// });

// let inp=document.querySelector("input")
// inp.addEventListener("keyup",()=>
// {
//     document.body.style.backgroundColor=inp.value;
// }
// )

//CLASS-LIST
// let par=document.querySelector("p");
// par.classList.add("b");

let myWindow;
let openWindow = document.querySelector("#openWindow");
let closeWindow = document.querySelector("#closeWindow");

openWindow.addEventListener("click", () => {
    myWindow = window.open("https://www.google.com", "_blank", "width=500,height=500");
});

closeWindow.addEventListener("click", () => {
    if (myWindow) {
        myWindow.close();
    }
});