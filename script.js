// Main JavaScript file
document.addEventListener("DOMContentLoaded", function () {
  console.log("Fiesta de Sabor Mexicano loaded!");

  // Form submission handler
  const reservationForm = document.querySelector("#reservation form");
  if (reservationForm) {
    reservationForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert(
        "Thank you for your reservation! We will contact you shortly to confirm."
      );
      reservationForm.reset();
    });
  }

  // Newsletter form submission
  const newsletterForms = document.querySelectorAll(".newsletter-form");
  newsletterForms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;
      alert(`Thank you for subscribing! You will receive updates at: ${email}`);
      this.reset();
    });
  });

  // Contact form submission
  const contactForm = document.querySelector("#contact form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Thank you for your message! We will get back to you soon.");
      this.reset();
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Skip if it's just "#"
      if (href === "#") return;

      e.preventDefault();
      const targetElement = document.querySelector(href);

      if (targetElement) {
        const headerHeight = 70; // Height of fixed header
        const targetPosition = targetElement.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Image lazy loading
  const images = document.querySelectorAll("img");
  images.forEach((img) => {
    if (img.complete) {
      img.classList.add("loaded");
    } else {
      img.addEventListener("load", function () {
        this.classList.add("loaded");
      });
      img.addEventListener("error", function () {
        // Add fallback image or handle error
        console.log("Image failed to load:", this.src);
      });
    }
  });

  // Feather icons replacement for dynamically added content
  function replaceFeatherIcons() {
    if (typeof feather !== "undefined") {
      feather.replace();
    }
  }

  // Initial feather icons replacement
  replaceFeatherIcons();

  // Observe DOM changes for new feather icons
  const observer = new MutationObserver(function (mutations) {
    let shouldReplace = false;
    mutations.forEach(function (mutation) {
      if (mutation.addedNodes.length) {
        shouldReplace = true;
      }
    });
    if (shouldReplace) {
      setTimeout(replaceFeatherIcons, 100);
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
});

// Full menu modal function
function showFullMenu() {
  const modalHTML = `
    <div id="menuModal" class="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-3xl font-bold text-primary">Full Menu</h2>
            <button onclick="closeMenuModal()" class="text-gray-500 hover:text-gray-700 text-2xl">
              &times;
            </button>
          </div>
          
          <!-- Appetizers -->
          <div class="mb-8">
            <h3 class="text-2xl font-bold mb-4 text-dark border-b-2 border-primary pb-2">Appetizers</h3>
            <div class="space-y-4">
              <div class="flex justify-between items-center">
                <div>
                  <h4 class="font-bold text-lg">Guacamole & Chips</h4>
                  <p class="text-gray-600">Fresh avocado dip with homemade tortilla chips</p>
                </div>
                <span class="font-bold text-lg">$8.99</span>
              </div>
              <div class="flex justify-between items-center">
                <div>
                  <h4 class="font-bold text-lg">Queso Fundido</h4>
                  <p class="text-gray-600">Melted cheese with chorizo and peppers</p>
                </div>
                <span class="font-bold text-lg">$10.99</span>
              </div>
              <div class="flex justify-between items-center">
                <div>
                  <h4 class="font-bold text-lg">Ceviche</h4>
                  <p class="text-gray-600">Fresh fish marinated in lime juice with tomatoes and cilantro</p>
                </div>
                <span class="font-bold text-lg">$12.99</span>
              </div>
            </div>
          </div>

          <!-- Main Courses -->
          <div class="mb-8">
            <h3 class="text-2xl font-bold mb-4 text-dark border-b-2 border-primary pb-2">Main Courses</h3>
            <div class="space-y-4">
              <div class="flex justify-between items-center">
                <div>
                  <h4 class="font-bold text-lg">Carne Asada</h4>
                  <p class="text-gray-600">Grilled steak with rice, beans, and tortillas</p>
                </div>
                <span class="font-bold text-lg">$18.99</span>
              </div>
              <div class="flex justify-between items-center">
                <div>
                  <h4 class="font-bold text-lg">Chile Relleno</h4>
                  <p class="text-gray-600">Stuffed poblano pepper with cheese and tomato sauce</p>
                </div>
                <span class="font-bold text-lg">$16.99</span>
              </div>
              <div class="flex justify-between items-center">
                <div>
                  <h4 class="font-bold text-lg">Pollo en Mole</h4>
                  <p class="text-gray-600">Chicken in traditional mole sauce with rice</p>
                </div>
                <span class="font-bold text-lg">$17.99</span>
              </div>
            </div>
          </div>

          <!-- Desserts -->
          <div class="mb-8">
            <h3 class="text-2xl font-bold mb-4 text-dark border-b-2 border-primary pb-2">Desserts</h3>
            <div class="space-y-4">
              <div class="flex justify-between items-center">
                <div>
                  <h4 class="font-bold text-lg">Churros</h4>
                  <p class="text-gray-600">Fried dough pastries with chocolate sauce</p>
                </div>
                <span class="font-bold text-lg">$6.99</span>
              </div>
              <div class="flex justify-between items-center">
                <div>
                  <h4 class="font-bold text-lg">Flan</h4>
                  <p class="text-gray-600">Traditional caramel custard</p>
                </div>
                <span class="font-bold text-lg">$5.99</span>
              </div>
              <div class="flex justify-between items-center">
                <div>
                  <h4 class="font-bold text-lg">Tres Leches Cake</h4>
                  <p class="text-gray-600">Three-milk sponge cake with whipped cream</p>
                </div>
                <span class="font-bold text-lg">$7.99</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modalHTML);
}

function closeMenuModal() {
  const modal = document.getElementById("menuModal");
  if (modal) {
    modal.remove();
  }
}

// Close modal when clicking outside
document.addEventListener("click", function (e) {
  if (e.target.id === "menuModal") {
    closeMenuModal();
  }
});
