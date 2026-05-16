function addSubject() {

    let row = document.createElement("div");
    row.className = "row";

    row.innerHTML =
        '<input type="number" class="credit" placeholder="Credit">' +
        '<input type="number" class="gp" placeholder="Grade Point">';

    document.getElementById("subjects").appendChild(row);
}

function calculateSGPA() {

    let credits = document.getElementsByClassName("credit");
    let gps = document.getElementsByClassName("gp");

    let totalCredits = 0;
    let totalPoints = 0;

    for (let i = 0; i < credits.length; i++) {

        let c = Number(credits[i].value);
        let g = Number(gps[i].value);

        totalCredits += c;
        totalPoints += c * g;
    }

    let sgpa = totalPoints / totalCredits;

    document.getElementById("result").innerHTML =
        "<h2>SGPA: " + sgpa.toFixed(2) + "</h2>";
}