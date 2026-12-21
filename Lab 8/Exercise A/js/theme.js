document.addEventListener("DOMContentLoaded", () => {
  // 1. Set current copyright year dynamically
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Collapse mobile navigation menu after clicking a nav link
  const navbarCollapse = document.getElementById("navbarContent");
  const navLinks = document.querySelectorAll("#navbarContent .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // 3. Pre-fill room type dropdown when clicking "Book" on a room card
  const roomButtons = document.querySelectorAll(".room-select-btn");
  const roomSelect = document.getElementById("roomType");
  roomButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedRoom = btn.getAttribute("data-room");
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
      }
    });
  });

  // 4. Bootstrap 5 custom form validation and confirmation alert
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccessAlert");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        successAlert.classList.remove("d-none");
        bookingForm.reset();
        bookingForm.classList.remove("was-validated");
      } else {
        successAlert.classList.add("d-none");
        bookingForm.classList.add("was-validated");
      }
    });
  }
});