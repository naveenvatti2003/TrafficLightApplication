let stopButtonEle = document.getElementById("stopButton")
let startButtonEle = document.getElementById("startButton")
let goButtonEle  = document.getElementById("goButton")

let stopLigth = document.getElementById("stopLigth")
let startLigth = document.getElementById("startLigth")
let goLigth = document.getElementById("goLigth")

function stopbutton() {
   stopButtonEle.style.backgroundColor="#cf1124"
   startButtonEle.style.backgroundColor="#4b5069"
   goButtonEle.style.backgroundColor="#4b5069"
   stopLigth.style.backgroundColor="#cf1124"
   startLigth.style.backgroundColor="#4b5069"
   goLigth.style.backgroundColor="#4b5069"

}

function startbutton() {
    stopButtonEle.style.backgroundColor="#4b5069"
    startButtonEle.style.backgroundColor="#f7c948"
    goButtonEle.style.backgroundColor="#4b5069"
    stopLigth.style.backgroundColor="#4b5069"
    startLigth.style.backgroundColor="#f7c948"
    goLigth.style.backgroundColor="#4b5069"
}
function gobutton() {
   stopButtonEle.style.backgroundColor="#4b5069"
   startButtonEle.style.backgroundColor="#4b5069"
   goButtonEle.style.backgroundColor="#199473"
   stopLigth.style.backgroundColor="#4b5069"
   startLigth.style.backgroundColor="#4b5069"
   goLigth.style.backgroundColor="#199473"
}

