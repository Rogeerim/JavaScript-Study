var newDate = new Date
var Hours = newDate.getHours()
var imageHour = window.document.getElementById("imgHora")
var horaText = window.document.getElementById("horaText")   

function displayHour() {
    if (Hours >= 6 && Hours < 12) {
        horaText.innerText = `Agora são ${Hours} horas`
        imageHour.style.backgroundImage = 'url("https://media.istockphoto.com/id/491701259/pt/foto/c%C3%A9u-azul-com-sol.jpg?s=612x612&w=0&k=20&c=RCRVeEg12zAf5zt_-gIjjJyiadxuP0-ulBEMT3ggaxM=")';
    } else if (Hours >= 12 && Hours < 18) {
        horaText.innerText = `Agora são ${Hours} horas`
        imageHour.style.backgroundImage = 'url("https://cdn.pixabay.com/photo/2015/03/22/16/31/sol-684868_640.jpg")';        
    } else {
        horaText.innerText = `Agora são ${Hours} horas`
        imageHour.style.backgroundImage = 'url("https://media.istockphoto.com/id/160421738/pt/foto/lua-num-dia-nublado.jpg?s=612x612&w=0&k=20&c=DpM8DrH4ClmniArf5t7wdgFounhLF8OdkaWOFevF4Zc=")';
    }
}