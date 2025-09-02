
const divInner = document.querySelector('#divInnerId')

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const randNumber = getRandomInt(1, 100)
console.log('Загаданное число:', randNumber)

function guessTheNymber() {
    const yourNumber = Number(document.getElementById('inputId').value)

    if(isNaN(yourNumber)) {
        divInner.innerHTML = '<span>Введите корректные значения</span>'
        return
    }

    if(yourNumber < 1 || yourNumber > 100) {
        divInner.innerHTML = '<span>Введите число от 1 до 100</span>'
        return
    } 
    
    if(yourNumber === randNumber) {
        divInner.innerHTML = '<span>Вы выиграли поздравляю!</span>'
        return
    }

    if(yourNumber < randNumber) {
        divInner.innerHTML = '<span>Введите число побольше!</span>'
        return
    }

    if(yourNumber > randNumber) {
        divInner.innerHTML = '<span>Введите число поменьше!</span>'
        return
    }
}