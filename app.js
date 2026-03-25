
function calculateAge() {
    let today = new Date();
    let dob = new Date(document.getElementById("date").value);

    if (!document.getElementById("date").value) {
        alert("Please select a date");
        return;
    }

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    // Adjust if current month/day is before birth month/day
    if (days < 0) {
        months -= 1;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate(); // previous month days
    }

    if (months < 0) {
        years -= 1;
        months += 12;
    }

    document.getElementById("result").innerText =
        `Your Age is: ${years} years, ${months} months, and ${days} days`;
}