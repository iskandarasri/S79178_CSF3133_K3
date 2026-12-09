// Select all required form fields, progress bar elements, and status message
const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-bar");
const readyMessage = document.getElementById("ready-msg");
const membershipForm = document.getElementById("membership-form");

// Function to calculate and update form completion progress
function updateFormProgress() {
    let completedCount = 0;

    trackedFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            completedCount++;
        }
    });

    // Each of the 4 fields contributes 25%
    const percentage = completedCount * 25;
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";

    // Display message when all 4 fields reach 100%
    if (percentage === 100) {
        readyMessage.textContent = "Ready to submit!";
    } else {
        readyMessage.textContent = "";
    }
}

// Listen for typing or selection changes on each field
trackedFields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// Handle form submission
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for joining KampusFit Club! We will contact you soon.");
    membershipForm.reset();
    updateFormProgress();
});