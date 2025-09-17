const btn = document.querySelector('#btn');
const inputText = document.querySelector('#text')
const square = document.querySelector('#square')
function clickButton() {
    console.log(inputText.value)
    square.style.backgroundColor = inputText.value
}
btn.addEventListener('click', clickButton)

const ebtn = document.querySelector('#e_btn');
ebtn.style.display = 'none'

const inputRange = document.querySelector('#range');
const circle = document.querySelector('#circle');

function changeWidth() {
    console.log(inputRange.value)
    circle.style.width = inputRange.value + '%'
    circle.style.height = inputRange.value + "%"

}
inputRange.addEventListener('input', changeWidth)

