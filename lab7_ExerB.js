//contact coach function
//function to contact coach
function contactCoach() {
    alert("You have contacted the coach! They will reach out to you shortly.");
}

//form progress bar
//get form element
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const activityInput = document.getElementById("activity");

//get progress bar element
const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

//store all 4 from fields in an array
const fields = [nameInput, emailInput, phoneInput, activityInput];

//uodate progress bar function
function updateProgress() {

    //declare completed fields variable
    let completed = 0;

    //check each field for value
    for (let i = 0; i < fields.length; i++) {
        if (fields[i].value.trim() !== "") {
            completed++;
        }
    }

    //calculate progress percentage
    let progress = (completed / fields.length) * 100;

    //update progress bar width
    bar.style.width = progress + "%";

    //display percentage
    percentage.innerHTML = progress + "%";

    //display message when all fields are completed
    if (progress === 100) {

        message.innerHTML = "All fields completed, Ready to submit!";
    }
    else {
        message.innerHTML = "";
    }
}

//event listeners
//update progress when user types
nameInput.addEventListener("input", updateProgress);
emailInput.addEventListener("input", updateProgress);
phoneInput.addEventListener("input", updateProgress);

//update progress when user selects an activity
activityInput.addEventListener("change", updateProgress);

//form submission 
//handle form submission
document.getElementById("joinForm").addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Form submitted successfully!");

    //check if all fields are completed
    if (this.checkValidity()) {

        alert("Registration submitted successfully!");

        //reset form
        this.reset();

        //reset progress bar
        updateProgress();
    }
});