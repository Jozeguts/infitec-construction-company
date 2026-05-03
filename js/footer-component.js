class FooterComponent extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
        <!--Footer... -->
    <footer class="py-5 text-white" style="background: linear-gradient(90deg, #800020 60%, #665808 100%);">
      <div class="container">
        <div class="row">
          <!-- Company Info -->
          <div class="col-lg-4 mb-4 mb-lg-0">
            <h5 class="fw-bold" style="color: #fff;">InfitechBuild Construction Company</h5>
            <p style="color: #fff;">Building Your Vision, Creating the Future</p>
            <ul class="list-unstyled mb-2">
              <li>
                <i class="fas fa-map-marker-alt me-2"></i>
                <span>5 Lewis Place, Woodland Montclair, Durban</span>
              </li>
              <li>
                <i class="fas fa-phone me-2"></i>
                <a href="tel:+27782686495" class="text-white">+27 78 268 6495</a>
              </li>
              <li>
                <i class="fas fa-envelope me-2"></i>
                <a href="mailto:infitechpoint@gmail.com" class="text-white">infitechpoint@gmail.com</a>
              </li>
            </ul>
            <div class="mt-3">
              <span class="badge bg-warning text-dark me-2 mb-2">ISO 9001:2015 Certified</span>
              <span class="badge bg-success mb-2">NHBRC Registered</span>
            </div>
          </div>
          <!-- Quick Links -->
          <div class="col-lg-2 mb-4 mb-lg-0">
            <h5 class="fw-bold" style="color:#fff;">Quick Links</h5>
            <ul class="list-unstyled">
              <li><a href="index.html" class="text-white-50">Home</a></li>
              <li><a href="about.html" class="text-white-50">About Us</a></li>
              <li><a href="services.html" class="text-white-50">Services</a></li>
              <li><a href="team.html" class="text-white-50">Our Team</a></li>
              <li><a href="projects.html" class="text-white-50">Projects</a></li>
              <li><a href="news.html" class="text-white-50">News</a></li>
              <li><a href="contact.html" class="text-white-50">Contact Us</a></li>
            </ul>
          </div>
          <!-- Resources -->
          <div class="col-lg-3 mb-4 mb-lg-0">
            <h5 class="fw-bold" style="color:#fff;">Resources</h5>
            <ul class="list-unstyled">
              <li><a href="faq.html" class="text-white-50">FAQs</a></li>
              <li><a href="careers.html" class="text-white-50">Careers</a></li>
              <!--
              <li><a href="documents/profile.pdf" class="text-white-50" target="_blank">Company Profile</a></li>
              <li><a href="downloads/annual-report.pdf" class="text-white-50" target="_blank">Annual Report</a></li>
              -->
              <li><a href="privacy.html" class="text-white-50">Privacy Policy</a></li>
              <li><a href="terms.html" class="text-white-50">Terms & Conditions</a></li>
            </ul>
          </div>
          <!-- Newsletter & Social -->
          <div class="col-lg-3">
            <h5 class="fw-bold" style="color:#fff;">Stay Connected</h5>
            <!--
            <form
              class="mb-3"
              autocomplete="off"
              method="post"
              action="newsletter_subscribe.php"
              id="footerNewsletterForm"
            >
              <div class="input-group">
                <input
                  type="email"
                  name="email"
                  class="form-control rounded-start"
                  placeholder="Your email"
                  aria-label="Your email for newsletter subscription"
                  required
                />
                <button class="btn btn-warning rounded-end" type="submit" aria-label="Subscribe to newsletter">
                  <i class="fas fa-paper-plane"></i>
                </button>
              </div>
              <div id="footerNewsletterMsg" class="small mt-2"></div>
            </form>
            -->
            <div class="social-icons mt-2">
          <a href="https://www.facebook.com" class="text-white me-3"><i class="fab fa-facebook-f fa-lg"></i></a>
          <a class=" text-white me-3 " href="https://wa.me/27615278944?text=Hello%20there!%20I%20hope%20you're%20doing%20well.%20I%20would%20like%20to%20inquire%20about%20your%20services." target="_blank">
                <i class="fab fa-whatsapp fa-lg"></i>
          </a>
          <a href="https://www.twitter.com" class="text-white me-3"><i class="fab fa-twitter fa-lg"></i></a>
          <a href="https://www.instagram.com" class="text-white me-3"><i class="fab fa-instagram fa-lg"></i></a>
          <a href="https://www.linkedin.com" class="text-white me-3"><i class="fab fa-linkedin-in fa-lg"></i></a>
          <a href="mailto:infitechpoint@gmail.com" class="text-white"><i class="fas fa-envelope fa-lg"></i></a>
        </div>
            <div class="mt-3">
              <span class="text-white-50 small">Mon-Fri: 8am - 5pm</span><br>
              <span class="text-white-50 small">Sat: 9am - 1pm</span>
            </div>
          </div>
        </div>
        <hr class="my-4" style="border-color: #fff3;" />
        <div class="text-center">
          <p class="mb-0" style="color:#fff;">
            &copy; 2025 InfitechBuild Construction Company. All rights reserved.
            <span class="text-white-50 ms-2">| Designed by InfitechBuild Web Team</span>
          </p>
        </div>
      </div>
    </footer>
    `;
  }
}
customElements.define('footer-component', FooterComponent);