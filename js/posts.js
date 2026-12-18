// Carga automática de artículos para blog.html (listado) y post.html (lectura)
async function cargarBitacora() {
  const listaContenedor = document.getElementById("lista-bitacora");
  const articuloContenedor = document.getElementById("articulo-contenido");

  if (!listaContenedor && !articuloContenedor) return;

  try {
    const respuesta = await fetch("data/posts.json");
    if (!respuesta.ok) throw new Error("No se pudo cargar data/posts.json");
    const posts = await respuesta.json();

    if (listaContenedor) {
      iniciarListado(posts, listaContenedor);
    }

    if (articuloContenedor) {
      mostrarArticulo(posts, articuloContenedor);
    }
  } catch (error) {
    const destino = listaContenedor || articuloContenedor;
    destino.innerHTML = `
      <p class="estado-vacio">
        No se pudieron cargar los recursos en este momento. Verificá estar
        abriendo el sitio desde Live Server o GitHub Pages.
      </p>
    `;
  }
}

function iniciarListado(posts, contenedor) {
  const botonesFiltro = document.querySelectorAll(".filtro-btn");

  const renderizar = (categoria) => {
    const filtrados =
      categoria === "Todos"
        ? posts
        : posts.filter((post) => post.categoria === categoria);

    if (filtrados.length === 0) {
      contenedor.innerHTML = `
        <p class="estado-vacio">
          Todavía no hay recursos publicados en <strong>${categoria}</strong>.
          ¡Podés proponer este tema para la próxima píldora en el laboratorio!
        </p>
      `;
      return;
    }

    contenedor.innerHTML = filtrados
      .map(
        (post) => `
          <article class="tarjeta blog-card">
            <div class="blog-meta">
              <span class="blog-fecha">${post.categoria.toUpperCase()}</span>
              <span class="blog-nivel">${post.nivel}</span>
            </div>
            <h3>${post.titulo}</h3>
            <p>${post.resumen}</p>
            <a href="post.html?id=${post.id}" class="link-flecha">
              Leer recurso →
            </a>
          </article>
        `
      )
      .join("");
  };

  botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
      botonesFiltro.forEach((b) => b.classList.remove("activo"));
      boton.classList.add("activo");
      renderizar(boton.dataset.categoria);
    });
  });

  renderizar("Todos");
}

function mostrarArticulo(posts, contenedor) {
  const params = new URLSearchParams(window.location.search);
  const idBuscado = params.get("id");
  const post = posts.find((p) => p.id === idBuscado) || posts[0];

  if (!post) {
    contenedor.innerHTML = `
      <p class="estado-vacio">No encontramos el recurso solicitado.</p>
    `;
    return;
  }

  document.title = `${post.titulo} | Bitácora CRU`;

  const etiquetaEl = document.getElementById("post-etiqueta");
  const tituloEl = document.getElementById("post-titulo");
  const metaEl = document.getElementById("post-meta");

  if (etiquetaEl) {
    etiquetaEl.textContent = `BITÁCORA // ${post.categoria.toUpperCase()}`;
  }
  if (tituloEl) tituloEl.textContent = post.titulo;
  if (metaEl) metaEl.textContent = `${post.fecha} · Nivel: ${post.nivel}`;

  contenedor.innerHTML = post.contenido
    .map((bloque) => {
      if (bloque.tipo === "subtitulo") {
        return `<h2>${bloque.texto}</h2>`;
      }
      if (bloque.tipo === "parrafo") {
        return `<p>${bloque.texto}</p>`;
      }
      if (bloque.tipo === "lista") {
        const items = bloque.items.map((item) => `<li>${item}</li>`).join("");
        return `<ul class="post-lista">${items}</ul>`;
      }
      if (bloque.tipo === "imagen") {
        return `
          <figure class="post-figura">
            <img src="${bloque.src}" alt="${bloque.alt}" />
            ${bloque.pie ? `<figcaption>${bloque.pie}</figcaption>` : ""}
          </figure>
        `;
      }
      return "";
    })
    .join("");
}

cargarBitacora();