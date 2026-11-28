//function to check student mark
function checkMark(event) {

    //prevent page from refreshing
    event.preventDefault();

    //get student name & mark
    let name = document.forms["gradeForm"]["name"].value;
    let mark = document.forms["gradeForm"]["mark"].value;

    //check empty name
    if (name.trim() === "") {
        alert("Name must be filled out.");
        return false;
    }

    //check empty mark
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    //convert mark into integer
    mark = Number(mark);

    //checl mark range
    if (mark < 0 || mark > 100) {
        alert("Mark must be between o and 100");
        return false;
    }

    //declare variable grade
    let grade;

    //determine student grade
    if (mark >= 80) {
        grade = "A";
    }
    else if (mark >= 65) {
        grade = "B";
    }
    else if (mark >= 50) {
        grade = "C";
    }
    else{
        grade = "F";
    }

    //display student result
    document.getElementById("result").innerHTML = name + " got grade " + grade;

    //change result color according to grade
    if (grade === "A" || grade === "B") {
        document.getElementById("result").style.color = "green";
    }
    else if (grade == "C") {
        document.getElementById("result").style.color = "orange";
    }
    else {
        document.getElementById("result").style.color = "red";
    }

    //display date and time
    document.getElementById("checkTime").innerHTML = "Checked on: " + new Date();
    return false;
}

//function to display grade table
function showTable() {
    
    //declare array
    let grades = ["A", "B", "C", "F"];

    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    //create table
    let tableHTML = "<table>";
    tableHTML += "<tr><th>Grade</th><th>Mark Range</th></tr>";

    //use for loop to display all grades
    for (let i=0; i < grades.length; i++) {
        tableHTML += 
            "<tr><td>" + grades[i] +
            "</td><td>" + ranges[i] +
            "</td></tr>";
    }

    tableHTML += "<\table>";

    //display table on webpage
    document.getElementById("tableContainer").innerHTML = tableHTML;
}

//function to generate random mark
function randomMark() {
    let randomNumber = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = randomNumber;
}