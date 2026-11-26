/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const titles = ["Length (Meter/Feet)", "Volume (Liters/Gallons)", "Mass (Kilograms/Pounds)"]
const messaures = ["meters", "feet", "liters", "gallons", "kilos", "pounds"]

const inputEl = document.getElementById("input")
const btnEl = document.getElementById("btn")
const bodyContainer = document.getElementById("body-container")
let conversions = ""
let convertedValues = []

btnEl.addEventListener("click", function (){
    console.log(inputEl.value + " Hello")
    // meter to feet
    convertValues(inputEl.value, 3.281)
    // feet to meter
    convertValues(inputEl.value, 0.3048)
    // liter to gallon
    convertValues(inputEl.value, 0.264)
    // gallon to liter
    convertValues(inputEl.value, 3.785)
    // kilo to pound
    convertValues(inputEl.value, 2.204)
    // pound to kilo
    convertValues(inputEl.value, 0.453)

    convert()
})

function convert () {
    conversions += 
    `
        <div id="list-items">
            <h2>${titles[0]}</h2>
            <p>${inputEl.value} ${messaures[0]} = ${convertedValues[0]} ${messaures[1]} | ${inputEl.value} ${messaures[1]} = ${convertedValues[0]} ${messaures[0]} </p>
        </div>
    `
    conversions += 
    `
        <div id="list-items">
            <h2>${titles[1]}</h2>
            <p>${inputEl.value} ${messaures[2]} = ${convertedValues[1]} ${messaures[3]} | ${inputEl.value} ${messaures[3]} = ${convertedValues[1]} ${messaures[2]} </p>
        </div>
    `
    conversions += 
    `
        <div id="list-items">
            <h2>${titles[2]}</h2>
            <p>${inputEl.value} ${messaures[4]} = ${convertedValues[2]} ${messaures[5]} | ${inputEl.value} ${messaures[5]} = ${convertedValues[2]} ${messaures[4]} </p>
        </div>
    `

    bodyContainer.innerHTML = conversions
}

function convertValues(number, multiply) {
    return convertedValues.push(number * multiply).toFixed(3)
}
