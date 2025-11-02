class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background-color: #1D3557;
          color: #F1FAEE;
          font-family: 'Montserrat', sans-serif;
        }
        
        footer {
          padding: 3rem 0 1rem 0;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }
        
        .grid {
          display: grid;
          gap: 2rem;
          margin-bottom: 2rem;
        }
        
        @media (min-width: 768px) {
          .grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        
        .footer-section h3 {
          font-size: 1.5rem;
          font-weight: bold;
          color: #E63946;
          margin-bottom: 1rem;
          font-family: 'Playfair Display', serif;
        }
        
        .footer-section h4 {
          font-size: 1.25rem;
          font-weight: bold;
          margin-bottom: 1rem;
          font-family: 'Playfair Display', serif;
        }
        
        .footer-section p {
          margin-bottom: 1rem;
          line-height: 1.6;
        }
        
        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
        
        .social-icon {
          transition: all 0.3s ease;
          color: #F1FAEE;
          text-decoration: none;
          display: inline-block;
          width: 40px;
          height: 40px;
          background-color: rgba(255,255,255,0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .social-icon:hover {
          transform: translateY(-3px);
          background-color: #E63946;
          color: white;
        }
        
        .hours-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .hours-list li {
          margin-bottom: 0.5rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        
        .hours-list li:last-child {
          border-bottom: none;
        }
        
        address {
          font-style: normal;
          line-height: 1.6;
        }
        
        address a {
          color: #F1FAEE;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        address a:hover {
          color: #E63946;
        }
        
        .newsletter-form {
          display: flex;
          margin-top: 1rem;
        }
        
        .newsletter-input {
          padding: 0.5rem 0.75rem;
          border-radius: 0.25rem 0 0 0.25rem;
          border: none;
          color: #2D3748;
          outline: none;
          flex-grow: 1;
          font-family: inherit;
        }
        
        .newsletter-button {
          background-color: #E63946;
          color: white;
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 0 0.25rem 0.25rem 0;
          cursor: pointer;
          transition: background-color 0.3s ease;
          font-family: inherit;
        }
        
        .newsletter-button:hover {
          background-color: #c53030;
        }
        
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.2);
          padding-top: 2rem;
          text-align: center;
          color: rgba(255,255,255,0.7);
        }
        
        a {
          color: inherit;
          text-decoration: none;
        }
        
        a:hover {
          color: #E63946;
        }
      </style>
      
      <footer>
        <div class="container">
          <div class="grid">
            <div class="footer-section">
              <h3>FIESTA DE SABOR</h3>
              <p>Bringing authentic Mexican flavors to your table since 1995.</p>
              <div class="social-links">
                <a href="#" class="social-icon" aria-label="Facebook">
                  <i data-feather="facebook"></i>
                </a>
                <a href="#" class="social-icon" aria-label="Instagram">
                  <i data-feather="instagram"></i>
                </a>
                <a href="#" class="social-icon" aria-label="Twitter">
                  <i data-feather="twitter"></i>
                </a>
              </div>
            </div>
            
            <div class="footer-section">
              <h4>Hours</h4>
              <ul class="hours-list">
                <li>Monday - Thursday: 11am - 10pm</li>
                <li>Friday - Saturday: 11am - 11pm</li>
                <li>Sunday: 12pm - 9pm</li>
              </ul>
            </div>
            
            <div class="footer-section">
              <h4>Location</h4>
              <address>
                123 Calle de Sabor<br>
                Ciudad del Gusto, MX 12345<br>
                <a href="tel:+11234567890">(123) 456-7890</a>
              </address>
            </div>
            
            <div class="footer-section">
              <h4>Newsletter</h4>
              <p>Subscribe for special offers and events</p>
              <form class="newsletter-form">
                <input type="email" placeholder="Your email" class="newsletter-input" required>
                <button type="submit" class="newsletter-button">
                  <i data-feather="send"></i>
                </button>
              </form>
            </div>
          </div>
          
          <div class="footer-bottom">
            <p>&copy; 2024 Fiesta de Sabor Mexicano. All rights reserved.</p>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define("custom-footer", CustomFooter);
