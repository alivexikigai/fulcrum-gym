
const modal = document.querySelector("#registration-modal");
const planButtons = document.querySelectorAll(".plan-button");
const selectedPlan = document.querySelector("#selected-plan");
const closeButton = document.querySelector(".close-modal");
const registrationForm = document.querySelector("#registration-form");
const heroButton = document.querySelector(".hero button");

planButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const plan = button.dataset.plan;

        selectedPlan.textContent = "Selected membership: " + plan;

        modal.showModal();

    });

});

closeButton.addEventListener("click", function () {
    modal.close();
});

heroButton.addEventListener("click", function () {
    document.querySelector("#memberships").scrollIntoView({
        behavior: "smooth"
    });
});

registrationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    alert("Demo application completed! No data has been sent.");

    registrationForm.reset();

    modal.close();

});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});

navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

const revealElements = document.querySelectorAll(
    ".benefit-card, .pricing-card, .contact-card"
);

const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    { threshold: 0.15 }
);

revealElements.forEach(function (element) {

    element.classList.add("reveal");

    observer.observe(element);

});
