const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if(mySrc === "images/chess-pieces1.png") {
        myImage.setAttribute("src", "images/chess-board1.png");
    } else {
        myImage.setAttribute("src", "images/chess-pieces1.png");
    }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
    const myName = prompt("Please enter your name: ");
    if (!myName) {
        setUserName();
    } else {
        localStorage.setItem("name", myName);
        myHeading.innerHTML = 'Chess: Art and Science, '+ myName;
    }
}

if(!localStorage.getItem("name")) {
    setUserName();
} else {
    const storedName = localStorage.getItem("name");
    myHeading.innerHTML = "Chess: Art and Science, " + storedName;
}

myButton.addEventListener("click", () => {
    setUserName();
});

