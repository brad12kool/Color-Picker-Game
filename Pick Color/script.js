const A = document.querySelector("#a")
const B = document.querySelector("#b")
const C = document.querySelector("#c")
const D = document.querySelector("#d")
const E = document.querySelector("#e")
const F = document.querySelector("#f")
const G = document.querySelector("#g")
const H = document.querySelector("#h")
const I = document.querySelector("#i")

const Correct = document.querySelector(".correct-wrong")
const Score = document.querySelector(".score")
const Reset = document.querySelector(".reset")

let score = 0
let colors = ["#0400ff", "#ff0000", "#ffae00ff", "#b3ff00ff", "#00ffc8ff", "#001affff", "#ff00f2ff", "#461c0bff", "#1b1b1bff", "#ff5e00ff"]
let sec_colors = ["#1511ffff", "#ff3737ff", "#ffcc5eff", "#b8ff14ff", "#97ffe9ff", "#1028ffff", "#ff3cf5ff", "#502210ff", "#1f1f1fff", "#ff670eff"]
let buttons = [A, B, C, D, E, F, G, H, I]

Score.textContent = score.toString()
Correct.textContent = " "

function startNewRound() {
    let odd = Math.floor(Math.random() * buttons.length)
    let col = Math.floor(Math.random() * colors.length)

    for(let i = 0; i < buttons.length; i++){
        let newButton = buttons[i].cloneNode(true)
        buttons[i].parentNode.replaceChild(newButton, buttons[i])
        buttons[i] = newButton

        if(i == odd){
            buttons[i].style.backgroundColor = sec_colors[col]
            buttons[i].className = "col-odd"
            
            buttons[i].addEventListener("click", function() {
                score++
                Score.textContent = score.toString()
                Correct.textContent = "Correct"
                Correct.style.color = "#28a745"
                startNewRound()
            })
        } else {
            buttons[i].style.backgroundColor = colors[col]
            buttons[i].className = "col"
            
            buttons[i].addEventListener("click", function() {
                score = Math.max(0, score - 1)
                Score.textContent = score.toString()
                Correct.textContent = "Wrong"
                Correct.style.color = "#ff0000"
                startNewRound()
            })
        }
    }
}

startNewRound()

if(Reset) {
    Reset.addEventListener("click", function() {
        score = 0
        Score.textContent = score.toString()
        startNewRound()
    })
}