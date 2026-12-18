// Inserta la barra de navegación y el pie de página en todas las páginas del sitio
const headerContenedor = document.getElementById("header-sitio");
const footerContenedor = document.getElementById("footer-sitio");

if (headerContenedor) {
  headerContenedor.outerHTML = `
    <header class="navbar">
      <div class="navbar-contenido">
        <a href="index.html#inicio" class="navbar-marca">
          <img
            src="assets/img/logo-CRU-transp-blanco.png"
            alt="Logo CRU"
            class="navbar-logo"
          />
        </a>

        <button class="menu-toggle" id="menu-toggle" aria-label="Abrir menú">
          ☰
        </button>

        <nav class="nav" id="nav-principal">
          <ul class="nav-lista">
            <li class="desplegable">
              <button class="desplegable-btn" type="button">
                SOBRE EL CLUB ▾
              </button>
              <ul class="sub-menu">
                <li><a href="index.html#sobre-el-club">Filosofía de trabajo</a></li>
                <li><a href="estatuto.html">Estatuto y áreas</a></li>
                <li><a href="coordinacion.html">Equipo de Coordinación</a></li>
              </ul>
            </li>

            <li class="desplegable">
              <button class="desplegable-btn" type="button">SUMATE ▾</button>
              <ul class="sub-menu">
                <li>
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSfj-Wfv7GOcB0qZcKXT9AAuQGsIKBow67nthZZqYpW_DIvmMg/viewform?usp=publish-editor"
                    target="_blank"
                    rel="noopener"
                  >
                    Formulario de preinscripción ↗
                  </a>
                </li>
                <li><a href="index.html#sumate">Información de contacto</a></li>
              </ul>
            </li>

            <li><a href="index.html#avisos">AVISOS</a></li>
            <li><a href="index.html#recursos">LINKS</a></li>
            <li><a href="blog.html">BITACORA</a></li>
          </ul>
        </nav>
      </div>
    </header>
  `;
}

if (footerContenedor) {
  footerContenedor.outerHTML = `
    <footer class="footer">
      <div class="contenedor footer-contenido">
        <p>CRU — Club de Robótica UNAHUR</p>
        <div class="footer-links">
          <a
            href="https://github.com/Qrenz0/CRU-web"
            target="_blank"
            rel="noopener"
          >
            GitHub
          </a>
          <a
            href="https://www.instagram.com/cru.unahur/"
            target="_blank"
            rel="noopener"
          >
            Instagram
          </a>
          <a href="mailto:clubroboticaunahur@gmail.com" 
          target="_blank" 
          rel="noopener"
          >
            Correo
          </a>
        </div>
      </div>
    </footer>
  `;
}