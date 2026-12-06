
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Open and close the mobile menu
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close the menu when a navigation link is clicked
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});



// HOMESCHOOLING ENQUIRY DISPLAY

const programmeSelect = document.querySelector("#programme");
const homeschoolDetails = document.querySelector("#homeschool-details");

programmeSelect.addEventListener("change", function () {

    if (programmeSelect.value === "Homeschooling Services") {

        homeschoolDetails.hidden = false;

    } else {

        homeschoolDetails.hidden = true;

        document.querySelector("#homeschool-support").value = "";
        document.querySelector("#homeschool-start").value = "";

    }

});



// =================================
// EAP PARENT ENQUIRY SUBMISSION
// =================================

// Paste your Google Apps Script Web App URL below


const scriptURL = "https://script.google.com/macros/s/AKfycbwOUTmcV_BQ_lqAMNjo2YYOtv1oNwggRRPksGYKQuVANmblhgzk__OxniOicE1dyJr6Sw/exec";
const enquiryForm = document.querySelector("#parent-enquiry-form");
const formStatus = document.querySelector("#form-status");

enquiryForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const submitButton = enquiryForm.querySelector("button[type='submit']");

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    formStatus.textContent = "Please wait while we process your enquiry.";

    const formData = new FormData(enquiryForm);

    fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams(formData)
    })
    .then(function () {

        formStatus.textContent =
            "Your enquiry submission has been sent. EAP will be in touch. If you do not hear from us, please contact us directly.";

        enquiryForm.reset();

        document.querySelector("#homeschool-details").hidden = true;

    })
    .catch(function (error) {

        formStatus.textContent =
            "We could not send your enquiry. Please try again or contact EAP directly.";

        console.error("EAP enquiry error:", error);

    })
    .finally(function () {

        submitButton.disabled = false;
        submitButton.textContent = "Submit Enquiry";

    });

});
