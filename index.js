const body = document.getElementsByTagName("body")[0]

//body.style.backgroundColor = "red";

function setColor(name) {
    body.style.backgroundColor = name;
}

//setColor("pink");

function randomColor() {
    const red = Math.round(Math.random() * 255);
    const green = Math.round(Math.random() * 255);
    const yellow = Math.round(Math.random() * 255);

    const color = `rgb(${red}, ${green}, ${yellow})`;

    body.style.backgroundColor = color;
}

randomColor()