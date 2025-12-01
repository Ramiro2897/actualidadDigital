// news.js
const API_KEY = "pub_2532a504595649d0953b4a0fb104d119";
let nextPage = null;


async function loadNews() {
  const base = `https://newsdata.io/api/1/news?apikey=${API_KEY}&q=colombia&language=es`;
  const url = nextPage ? `${base}&page=${nextPage}` : base;

  try {
    const res = await fetch(url);
    const data = await res.json();

    console.log("Noticias cargadas:", data);

    renderNews(data.results);

    // Guardar la siguiente página
    nextPage = data.nextPage || null;
  } catch (err) {
    console.error("Error al cargar noticias:", err);
  }
}

function renderNews(results) {
  const grid = document.getElementById("news-grid");

  // Limpiar noticias anteriores
  grid.innerHTML = "";

  if (results.length > 0) {
    // Tomamos la primera noticia como destacada
    const noticiaDestacada = results[0]; 

    const heroSection = document.querySelector('#hero-section');
    heroSection.innerHTML = `
        <p class="text-sm font-semibold uppercase opacity-80 mb-2">Noticia Destacada</p>
        <h2 class="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            ${noticiaDestacada.title}
        </h2>
        <p class="text-lg opacity-90 mb-6 max-w-2xl">
            ${noticiaDestacada.description}
        </p>
        <a href="${noticiaDestacada.link}" target="_blank" class="inline-block bg-white text-indigo-700 font-bold py-3 px-6 rounded-full hover:bg-indigo-100 transition duration-300 shadow-md">
            Leer Artículo Completo
        </a>
    `;
  }

  // Renderizamos las demás noticias
  results.forEach(noticia => {
    const img = noticia.image_url || "https://placehold.co/600x400/cccccc/ffffff?text=Sin+Imagen";
    const categoria = noticia.category?.[0] || "General";
    const titulo = noticia.title || "Sin título";
    const contenido = noticia.description || "Sin descripción.";
    const fecha = noticia.pubDate || "Fecha desconocida";
    const autor = noticia.creator?.[0] || "Desconocido";
    const link = noticia.link || "#";

    const maxLength = 200;
    const resumen = contenido.length > maxLength ? contenido.slice(0, maxLength) + "..." : contenido;

    const card = `
      <div class="bg-white rounded-xl shadow-lg overflow-hidden transition duration-300 news-card-hover">
          <img src="${img}" class="w-full h-48 object-cover">

          <div class="p-6">
              <span class="text-xs font-semibold uppercase bg-indigo-100 text-indigo-600 py-1 px-3 rounded-full mb-3 inline-block">${categoria}</span>

              <h4 class="text-xl font-bold text-gray-800 mb-3 hover:text-indigo-600 transition duration-150 cursor-pointer">
                <a href="${link}" target="_blank">${titulo}</a>
              </h4>

              <p class="text-gray-600 mb-4 text-sm">
                ${resumen}
              </p>

              <div class="flex justify-between items-center text-xs text-gray-400">
                <span>${fecha}</span>
                <span>Por ${autor}</span>
              </div>
          </div>
      </div>
    `;

    grid.innerHTML += card;
  });
}


document.addEventListener("DOMContentLoaded", loadNews);


