function calculateBMI(){
    let weightValue = document.getElementById("weight").value;
    let heightValue = document.getElementById("height").value;

    let weight = parseFloat(weightValue);
    let height = parseFloat(heightValue);

    if (isNaN(weight) || isNaN(height) || height <= 0 || weight <= 0) {
        let res = document.getElementById("result");
        res.classList.remove("show");
        res.style.color = "#b91c1c";
        res.innerText = "Please enter valid weight (kg) and height (cm).";
        return;
    }

    height = height / 100;

    let bmi = weight / (height * height);

    let category = "";
    let color = "";
    if (bmi < 18.5) { category = "Underweight"; color = "#f59e0b"; }
    else if (bmi < 25) { category = "Normal"; color = "#16a34a"; }
    else if (bmi < 30) { category = "Overweight"; color = "#f97316"; }
    else { category = "Obese"; color = "#dc2626"; }

    let res = document.getElementById("result");
    res.classList.remove("show");
    // force reflow to restart transition
    void res.offsetWidth;
    res.style.color = color;
    res.innerText = "Your BMI is " + bmi.toFixed(2) + " (" + category + ")";
    res.classList.add("show");
}