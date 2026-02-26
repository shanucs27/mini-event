const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const branchInput = document.getElementById("branch");
const agreeInput = document.getElementById("agree");
const previewText = document.getElementById("previewText");
const message = document.getElementById("message");

function updatePreview() {
    previewText.textContent =
        "Name: " + nameInput.value +
        " | Email: " + emailInput.value +
        " | Branch: " + branchInput.value;
}

nameInput.addEventListener("input", updatePreview);
emailInput.addEventListener("input", updatePreview);
branchInput.addEventListener("change", updatePreview);

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    let errors = [];

    if (name.length < 3) {
        errors.push("Name must be at least 3 characters.");
    }

    if (!(email.includes("@") && email.includes("."))) {
        errors.push("Enter valid email.");
    }

    if (!agreeInput.checked) {
        errors.push("You must agree to terms.");
    }

    if (errors.length > 0) {
        message.style.color = "red";
        message.innerHTML = errors.join("<br>");
    } else {
        message.style.color = "green";
        message.textContent = "Registered successfully!";
        form.reset();
        previewText.textContent = "Your details will appear here...";
    }
});
