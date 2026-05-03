class NavbarComponent extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
       <!-- Navigation -->
    <div class="content-wrapper">
      <nav class="navbar navbar-expand-lg navbar-dark fixed-top" style="background: linear-gradient(90deg, #800020 60%, #665808 100%);">
        <div class="container-fluid">
          <a class="navbar-brand" href="index.html">
            <img src="images/Logo.jpg" alt="InfitechBuild Construction Company Logo" width="80" height="40" class="d-inline-block align-text-top me-2" style="border-radius: 50%;">
            InfitechBuild Construction
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNavDropdown">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
              <li class="nav-item"><a class="nav-link" href="about.html">About</a></li>
              <li class="nav-item"><a class="nav-link" href="contact.html">Contact Us</a></li>
              <li class="nav-item dropdown">
                <a class="nav-link" href="#" id="servicesDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">Services</a>
                <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="servicesDropdown">
                  <li><a class="dropdown-item" href="services.html#services-overview">Services Overview</a></li>
                  <li><a class="dropdown-item" href="planning.html#architectural-planning">Architectural Planning</a></li>
                  <li><a class="dropdown-item" href="design.html#engineering-design">Engineering Design</a></li>
                  <li><a class="dropdown-item" href="construction.html#project-consultation">Project Consultation</a></li>
                  <li><a class="dropdown-item" href="interior.html#interior-finishing">Interior Finishing</a></li>
                  <li><a class="dropdown-item" href="inspection.html#final-inspections">Final Inspections</a></li>
                  
                </ul>
              </li>
              <li class="nav-item"><a class="nav-link" href="team.html">Gallery & Team</a></li>
              <li class="nav-item"><a class="nav-link" href="projects.html">Projects</a></li>
              <li class="nav-item"><a class="nav-link" href="news.html">News</a></li>
            </ul>
            <div class="navbar-icons d-flex align-items-center">
              <a href="tel:+27785310709" class="navbar-contact-link me-3">
                <span class="contact-number">+27785310709</span>
                <i class="fas fa-phone ms-2"></i>
              </a>
              <a class="me-3" style="color:aliceblue" href="https://wa.me/27615278944?text=Hello%20there!%20I%20hope%20you're%20doing%20well.%20I%20would%20like%20to%20inquire%20about%20your%20services." target="_blank">
                <i class="fab fa-whatsapp fa-lg"></i>
              </a>
              <a href="https://www.facebook.com" class="text-white me-3" style="color:aliceblue"><i class="fab fa-facebook-f fa-lg"></i></a>             
              <a href="https://www.twitter.com" class="text-white me-3"><i class="fab fa-twitter fa-lg"></i></a>
              <a href="https://www.instagram.com" class="text-white me-3"><i class="fab fa-instagram fa-lg"></i></a>
              <a href="https://www.linkedin.com" class="text-white me-3"><i class="fab fa-linkedin-in fa-lg"></i></a>
              <a href="mailto:infitechpoint@gmail.com" class="me-3" style="color: aliceblue;"><i class="fas fa-envelope"></i></a>
            </div>
          </div>
        </div>
      </nav>
    </div>
    `;
  }
}
customElements.define('navbar-component', NavbarComponent);