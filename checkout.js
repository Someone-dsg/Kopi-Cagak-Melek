// Additional checkout functionality
document.addEventListener("DOMContentLoaded", function () {
  // Enable checkout button when cart has items
  const checkoutBtn = document.getElementById("checkout-btn");
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (checkoutBtn && cart.length > 0) {
    checkoutBtn.disabled = false;
  }

  // Form validation
  const nameInput = document.getElementById("name");
  const addressInput = document.getElementById("address");
  const phoneInput = document.getElementById("phone");

  if (nameInput && addressInput && phoneInput) {
    // Real-time form validation
    const inputs = [nameInput, addressInput, phoneInput];

    inputs.forEach((input) => {
      input.addEventListener("input", function () {
        validateCheckoutForm();
      });

      input.addEventListener("blur", function () {
        validateCheckoutForm();
      });
    });

    // Initial validation
    validateCheckoutForm();
  }

  // Payment method details toggle
  const paymentOptions = document.querySelectorAll('input[name="payment"]');
  paymentOptions.forEach((option) => {
    option.addEventListener("change", function () {
      // All payment details are shown/hidden via CSS
      // Additional logic can be added here if needed
    });
  });
});

// Validate checkout form
function validateCheckoutForm() {
  const name = document.getElementById("name").value.trim();
  const address = document.getElementById("address").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const checkoutBtn = document.getElementById("checkout-btn");

  // Basic validation
  const isValid = name.length > 0 && address.length > 0 && phone.length > 0;

  if (checkoutBtn) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    checkoutBtn.disabled = !isValid || cart.length === 0;
  }

  return isValid;
}
