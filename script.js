const modal = document.querySelector("#registration-modal");
const planButtons = document.querySelectorAll(".plan-button");
const selectedPlan = document.querySelector("#selected-plan");
const closeButton = document.querySelector(".close-modal");
const registrationForm = document.querySelector("#registration-form");
const heroButton = document.querySelector(".hero button");

planButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const plan = button.dataset.plan;

    const card = button.closest(".pricing-card");

    const price = card.querySelector(".price").textContent.trim();

    selectedPlan.textContent = `${plan} — ${price}`;

    modal.showModal();
  });
});

closeButton.addEventListener("click", function () {
  modal.close();
});

heroButton.addEventListener("click", function () {
  document.querySelector("#memberships").scrollIntoView({
    behavior: "smooth",
  });
});

// Registration form validation

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");

// Display validation errors

function showError(input, errorElement, message) {
  input.classList.add("invalid");
  input.setAttribute("aria-invalid", "true");
  errorElement.textContent = message;
}

// Remove validation errors

function clearError(input, errorElement) {
  input.classList.remove("invalid");
  input.removeAttribute("aria-invalid");
  errorElement.textContent = "";
}

// Clear errors while typing

nameInput.addEventListener("input", function () {
  clearError(nameInput, nameError);
});

emailInput.addEventListener("input", function () {
  clearError(emailInput, emailError);
});

// Handle form submission

registrationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const fullName = nameInput.value.trim();
  const email = emailInput.value.trim();

  let isValid = true;

  clearError(nameInput, nameError);
  clearError(emailInput, emailError);

  // Validate full name

  if (fullName === "") {
    showError(nameInput, nameError, "Please enter your full name.");
    isValid = false;
  } else if (fullName.length < 2) {
    showError(nameInput, nameError, "Please enter at least 2 characters.");
    isValid = false;
  }

  // Validate email address

  if (email === "") {
    showError(emailInput, emailError, "Please enter your email address.");
    isValid = false;
  } else if (emailInput.validity.typeMismatch) {
    showError(emailInput, emailError, "Please enter a valid email address.");
    isValid = false;
  }

  // Stop submission if errors exist

  if (!isValid) {
    registrationForm.querySelector(".invalid").focus();
    return;
  }

  // Display success screen

  registrationForm.hidden = true;
  registrationForm.style.display = "none";
  selectedPlan.hidden = true;
  modal.querySelector("h2").hidden = true;

  const successMessage = document.createElement("div");

  successMessage.className = "success-message";

  successMessage.innerHTML = `
        <div class="success-icon" aria-hidden="true">✓</div>

        <h3>Application Complete!</h3>

        <p class="success-plan"></p>

        <p>
            Thank you for choosing Fulcrum Gym.
            This is a demonstration. No data has been sent.
        </p>

        <button type="button" id="success-close">
            Done
        </button>
    `;

  successMessage.querySelector(".success-plan").textContent =
    selectedPlan.textContent;

  modal.appendChild(successMessage);

  const successClose = document.getElementById("success-close");

  successClose.addEventListener("click", function () {
    modal.close();
  });

  successClose.focus();
});

// Reset registration window when closed

modal.addEventListener("close", function () {
  registrationForm.reset();

  clearError(nameInput, nameError);
  clearError(emailInput, emailError);

  registrationForm.hidden = false;
  registrationForm.style.removeProperty("display");

  selectedPlan.hidden = false;
  modal.querySelector("h2").hidden = false;

  const successMessage = modal.querySelector(".success-message");

  if (successMessage) {
    successMessage.remove();
  }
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
  ".benefit-card, .pricing-card, .contact-card",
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
  { threshold: 0.15 },
);

revealElements.forEach(function (element) {
  element.classList.add("reveal");

  observer.observe(element);
});

const year = document.getElementById("year");
year.textContent = new Date().getFullYear();
// Calculate discounted annual membership price

function calculatePrice(monthlyPrice, discountRate) {
  const annualPrice = monthlyPrice * 12;
  const discount = annualPrice * discountRate;
  const finalPrice = annualPrice - discount;

  return finalPrice;
}
// Membership pricing toggle

const monthlyBtn = document.getElementById("monthly-btn");
const yearlyBtn = document.getElementById("yearly-btn");
monthlyBtn.addEventListener("click", function () {
  yearlyBtn.classList.remove("active");
  monthlyBtn.classList.add("active");

  yearlyBtn.setAttribute("aria-pressed", "false");
  monthlyBtn.setAttribute("aria-pressed", "true");

  updatePrices(false);
});

yearlyBtn.addEventListener("click", function () {
  yearlyBtn.classList.add("active");
  monthlyBtn.classList.remove("active");

  yearlyBtn.setAttribute("aria-pressed", "true");
  monthlyBtn.setAttribute("aria-pressed", "false");

  updatePrices(true);
});
// Update membership prices

function updatePrices(isYearly) {
  const prices = document.querySelectorAll(".pricing-card .price");

  prices.forEach(function (price) {
    const monthlyPrice = Number(price.dataset.monthly);

    if (isYearly) {
      price.innerHTML = `€${calculatePrice(monthlyPrice, 0.2)}<span>/year</span>`;
    } else {
      price.innerHTML = `€${monthlyPrice}<span>/month</span>`;
    }
  });
}
