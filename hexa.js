const hexa = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 'a', 'b', 'c', 'd', 'e', 'f']

const btn = document.getElementById('btn')
const color = document.querySelector('.span-color')

btn.addEventListener('click', function () {
    let hexaColor = '#'

    for (let i = 0; i < 6; i++) {
        const randomNumber = Math.floor(Math.random() * hexa.length)
        hexaColor += hexa[randomNumber]
    }

    console.log(hexaColor)

    const mainColor = document.querySelector('#main-color')
    mainColor.style.backgroundColor = hexaColor

    color.textContent = hexaColor
})
