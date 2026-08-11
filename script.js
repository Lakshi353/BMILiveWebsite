const weight = document.getElementById("weight");
const height = document.getElementById("height");          
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const num3 = document.getElementById("num3");
const BMIBtn = document.getElementById("BMIBtn");
const averageBtn = document.getElementById("averageBtn");
const output = document.getElementById("output");

function calculateBMI(event) {
event.preventDefault();
let calculate = Number(weight.value) / (Number(height.value) * Number(height.value));
output.innerHTML = "BMI result: " + calculate.toFixed(2);
}
BMIBtn.addeventListener("click", calculateBMI);

function calculateAverage(event) {
    event.preventDefault();
    let average = Number(num1.value + num2.value + num3.value) / 3;
    output.innerHTML = "average result:" +calculate.toFixed(2);
}
average.addeventListener("click", averageBtn)


