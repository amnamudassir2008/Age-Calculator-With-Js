function generateAge() {

    let age = document.getElementById("age").value;

    if (!age) {
        document.getElementById("result").innerHTML = "Please select a date";
        return;
    }

    let currentDate = new Date();
    let birthDate = new Date(age);

    if (birthDate > currentDate) {
        document.getElementById("result").innerHTML = "Please enter a valid date";
        return;
    }

    let years = currentDate.getFullYear() - birthDate.getFullYear();

    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        days += 30;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("result").innerHTML =
        `🎉${years} years <br> 📆${months} months <br> 📆${days} days`;
}
function resetForm() {
    document.getElementById("age").value = "";
    document.getElementById("result").innerHTML = "";
}