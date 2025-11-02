class CustomHeader extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.3s ease;
          background-color: rgba(29, 53, 87, 0.9);
          backdrop-filter: blur(10px);
        }
        
        .scrolled {
          background-color: rgba(29, 53, 87, 0.95);
          box-shadow: 0 2px 20px rgba(0,0,0,0.2);
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 70px;
        }
        
        .logo {
          font-size: 1.875rem;
          font-weight: bold;
          display: flex;
          align-items: center;
          text-decoration: none;
          font-family: 'Playfair Display', serif;
        }
        
        .logo-primary {
          color: #E63946;
        }
        
        .logo-light {
          color: #F1FAEE;
        }
        
        .desktop-nav {
          display: none;
        }
        
        @media (min-width: 768px) {
          .desktop-nav {
            display: block;
          }
        }
        
        .nav-list {
          display: flex;
          gap: 2rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        
        .nav-link {
          color: #F1FAEE;
          text-decoration: none;
          position: relative;
          padding: 0.5rem 0;
          font-weight: 500;
          transition: color 0.3s ease;
        }
        
        .nav-link:hover {
          color: #E63946;
        }
        
        .nav-link:after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background-color: #E63946;
          transition: width 0.3s ease;
        }
        
        .nav-link:hover:after {
          width: 100%;
        }
        
        .mobile-menu-button {
          display: block;
          color: #F1FAEE;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1.5rem;
          padding: 0.5rem;
        }
        
        @media (min-width: 768px) {
          .mobile-menu-button {
            display: none;
          }
        }
        
        .mobile-menu {
          display: none;
          background-color: #1D3557;
          padding: 1rem;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }
        
        .mobile-menu.active {
          display: block;
        }
        
        .mobile-nav-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        
        .mobile-nav-link {
          color: #F1FAEE;
          text-decoration: none;
          display: block;
          padding: 0.75rem 1rem;
          border-radius: 0.375rem;
          transition: background-color 0.3s ease;
          font-weight: 500;
        }
        
        .mobile-nav-link:hover {
          background-color: rgba(255,255,255,0.1);
          color: #E63946;
        }
      </style>
      
      <header>
        <div class="container">
          <a href="/" class="logo">
            <span class="logo-primary">FIESTA</span>
            <span class="logo-light">DE SABOR</span>
          </a>
          
          <nav class="desktop-nav">
            <ul class="nav-list">
              <li><a href="/" class="nav-link">Home</a></li>
              <li><a href="#menu" class="nav-link">Menu</a></li>
              <li><a href="#about" class="nav-link">About</a></li>
              <li><a href="#reservation" class="nav-link">Reservations</a></li>
              <li><a href="#contact" class="nav-link">Contact</a></li>
            </ul>
          </nav>
          
          <div class="mobile-menu-container">
            <button class="mobile-menu-button">
              ☰
            </button>
          </div>
        </div>
        
        <!-- Mobile Menu -->
        <div class="mobile-menu">
          <ul class="mobile-nav-list">
            <li><a href="/" class="mobile-nav-link">Home</a></li>
            <li><a href="#menu" class="mobile-nav-link">Menu</a></li>
            <li><a href="#about" class="mobile-nav-link">About</a></li>
            <li><a href="#reservation" class="mobile-nav-link">Reservations</a></li>
            <li><a href="#contact" class="mobile-nav-link">Contact</a></li>
          </ul>
        </div>
      </header>
    `;

    // Header scroll effect
    window.addEventListener("scroll", () => {
      const header = this.shadowRoot.querySelector("header");
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });

    // Mobile menu toggle
    const mobileMenuButton = this.shadowRoot.querySelector(
      ".mobile-menu-button"
    );
    const mobileMenu = this.shadowRoot.querySelector(".mobile-menu");

    mobileMenuButton.addEventListener("click", () => {
      mobileMenu.classList.toggle("active");
    });

    // Close mobile menu when clicking on links
    const mobileLinks = this.shadowRoot.querySelectorAll(".mobile-nav-link");
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
      });
    });
  }
}

customElements.define("custom-header", CustomHeader);
