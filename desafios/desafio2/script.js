var newDate = new Date
var Year = newDate.getFullYear()
var anoNascimento = window.document.getElementById("iAno")
var imgLabel = window.document.getElementById("resultImage")
var resultText = window.document.getElementById("resultText")

function CalcIdade() {
    var Nascimento = Number(anoNascimento.value)
    var Idade = Year - Nascimento

    if (Idade < 6) {
        alert("Bebe")
        imgLabel.style.backgroundImage = 'url("https://img.magnific.com/free-photo/shot-cute-baby-girl-looking-camera_329181-19580.jpg?semt=ais_hybrid&w=740&q=80")'
        resultText.innerText = "asdasd"
    } else if (Idade >= 6 && Idade < 12) {
        alert("Criança")
    } else if (Idade >= 12 && Idade < 18) {
        alert("Adolescente")
    } else if (Idade >= 18) {
        alert("Adulto")
    }
}
