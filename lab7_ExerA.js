// Automatic slideshow

//declare slide index
let slideIndex = 0;

//function to display slides
function showSlides() {

    let slides = document.getElementsByClassName("slide");

    //hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    //move to next slide
    slideIndex++;

    //return to first slide
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    //display current slide
    slides[slideIndex - 1].style.display = "block";

    //repeat slideshow every 3 seconds
    setTimeout(showSlides, 3000);
}

//start slideshow when page loads
showSlides();

//volunteer progress bar

//declare variable
let progress = 0;

//get html element
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

//join button click event
joinButton.addEventListener("click", function () {

    //increase progress by 10%
    if (progress < 100) {
        progress += 10;
    }

    //update progress bar
    bar.style.width = progress + "%";

    //display percentage
    percentage.innerHTML = progress + "%";

    //update message
    if (progress === 100) {
        message.innerHTML = "You are now a volunteer!";
    }

    //check if full
    if (progress === 100) {
        
        message.innerHTML = "Registration is full.";

        //disable join button
        joinButton.disabled = true;
    }

});

//reset button click event
resetButton.addEventListener("click", function () {

    //reset progress value
    progress = 0;

    //reset progress bar
    bar.style.width = "0%";

    //reset percentage
    percentage.innerHTML = "0%";

    //clear message
    message.innerHTML = "";

    //enable join button
    joinButton.disabled = false;
});

//faq collapsible section
//select all collapsible buttons
const collapsibles = document.querySelectorAll(".collapsible");

//add click event listener to each button
collapsibles.forEach(function (collapsible) {
    collapsible.addEventListener("click", function () {

        //get answer section
        const panel = this.nextElementSibling;

        //open or close answer section
        if (panel.style.display === "block") {
            panel.style.display = "none";
        }
        else {
            panel.style.display = "block";
        }
    });
});