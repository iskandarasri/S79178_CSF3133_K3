document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const countBadge = document.getElementById("cart-count");
  const cartItemsContainer = document.getElementById("cart-items-container");
  const cartTotalEl = document.getElementById("cart-total");
  const clearCartBtn = document.getElementById("clear-cart-btn");
  const toastEl = document.getElementById("cartToast");
  const toastMessageEl = document.getElementById("cart-toast-message");
  const addButtons = document.querySelectorAll(".add-to-cart");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const contactForm = document.querySelector("#contact form");

  const toast = toastEl ? new bootstrap.Toast(toastEl, { delay: 2200 }) : null;

  function renderCart() {
    if (countBadge) {
      countBadge.textContent = String(cart.length);
    }

    if (!cartItemsContainer || !cartTotalEl) return;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="text-muted mb-0">Your cart is currently empty.</p>';
      cartTotalEl.textContent = "0.00";
      return;
    }

    const list = document.createElement("ul");
    list.className = "list-group list-group-flush";

    let total = 0;
    cart.forEach((item, index) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center px-0";
      li.innerHTML = `
        <span>${index + 1}. ${item.name}</span>
        <strong>RM ${item.price.toFixed(2)}</strong>
      `;
      list.appendChild(li);
    });

    cartItemsContainer.innerHTML = "";
    cartItemsContainer.appendChild(list);
    cartTotalEl.textContent = total.toFixed(2);
  }

  addButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name") || "Item";
      const price = parseFloat(button.getAttribute("data-price") || "0");

      cart.push({ name, price });
      renderCart();

      if (toast && toastMessageEl) {
        toastMessageEl.textContent = `Added "${name}" (RM ${price.toFixed(2)}) to cart.`;
        toast.show();
      }
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => {
        item.classList.remove("active");
        item.removeAttribute("aria-current");
      });
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    });
  });

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }
      if (toast && toastMessageEl) {
        toastMessageEl.textContent = "Message sent! We will get back to you soon.";
        toast.show();
      }
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }

  renderCart();
});