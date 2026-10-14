var newDate = new Date
var Year = newDate.getFullYear()
var anoNascimento = window.document.getElementById("iAno")

function CalcIdade() {
    var Nascimento = Number(anoNascimento.value)
    var Idade = Year - Nascimento

    if (Idade > 6 && Idade < 12) {
        alert("Criança")
    }
}
