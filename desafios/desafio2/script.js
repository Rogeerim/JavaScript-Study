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
        imgLabel.src = "https://img.magnific.com/free-photo/shot-cute-baby-girl-looking-camera_329181-19580.jpg?semt=ais_hybrid&w=740&q=80"
        resultText.style.display = 'block'
        resultText.innerText = "Tu e bebe"
    } else if (Idade >= 6 && Idade < 12) {
        alert("Criança")
        imgLabel.src = "https://images.pexels.com/photos/33136162/pexels-photo-33136162.jpeg?cs=srgb&dl=pexels-helen1-33136162.jpg&fm=jpg"
        resultText.style.display = 'block'
        resultText.innerText = "Tu e criansa"
    } else if (Idade >= 12 && Idade < 18) {
        alert("Adolescente")
        imgLabel.src = "https://img.magnific.com/fotos-gratis/atraente-sorridente-feliz-jovem-gorda-de-cabelos-encaracolados-falando-casualmente-relaxado-de-maos-dadas-bolso-jeans-elegante-jaqueta-andando-no-centro-esperando-namorado-parque-trazer-sorvete-passeio-a-noite-de-verao_176420-50541.jpg?semt=ais_hybrid&w=740&q=80"
        resultText.style.display = 'block'
        resultText.innerText = "Tu e adolescente"
    } else if (Idade >= 18) {
        alert("Adulto")
        imgLabel.src = "https://img.magnific.com/free-photo/young-man-with-charming-smile-blue-eyes-posing_176420-15602.jpg?semt=ais_hybrid&w=740&q=80"
        resultText.style.display = 'block'
        resultText.innerText = "Tu e adulto"
    }
}
