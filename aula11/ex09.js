var Vel = 88
var cintoAtivo = false
console.log(`A velocidade do seu carro é ${Vel}`)
if (Vel > 80) {
    console.log("Voce ultrapassou a velocidaade permitida. Multado!")
    if (cintoAtivo == false) {
    console.log("Cade o cinto?")            
    }
} else {
    console.log("Velocidade correta.") 
}
console.log("Dirija sempre usando cinto de segurança!")