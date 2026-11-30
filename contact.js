const form = document.querySelector("form");
const nameField = document.getElementById("name");

// restore and save name
nameField.value = localStorage.getItem("customerName") || "";
nameField.addEventListener("input", function() {
    localStorage.setItem("customerName", nameField.value);
});

// keep answers & clear old error messages
form.noValidate = true;
form.addEventListener("submit", function (event) {
    event.preventDefault();
    form.querySelectorAll(".field-error").forEach(function (error) {
        error.remove();
    });

    let firstInvalid = null;

    // check fields and show each error
    for (const field of form.querySelectorAll("[required]")) {
        if (field.validity.valid) continue;

        const error = document.createElement("div");
        error.className = "field-error";
        error.textContent = field.validationMessage;
        field.after(error);
        
        if (firstInvalid === null) firstInvalid = field;
    }

    // focus error, or confirmation 
    if (firstInvalid) {
        firstInvalid.focus();
    } else {
        alert("Form passed validation!");
    }
});