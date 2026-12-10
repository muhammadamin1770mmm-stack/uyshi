let in1 = document.getElementById("in1")
let in2 = document.getElementById("in2")
let box = document.getElementById("box")
let btn = document.getElementById("btn")

function typeF() {
  if (in2.type === "password") {
    in2.type = "text";
    btn.src = "img/eyenot.png"
  } else {
    in2.type = "password";
    btn.src = "img/eye.png"
  }
}