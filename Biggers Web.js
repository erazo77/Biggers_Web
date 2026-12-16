




//* push fondo *//

const body = document.querySelector("body");
const Boton_fondo = document.getElementById("Boton_fondo");


Boton_fondo.onclick = function () {
  Boton_fondo.classList.toggle("active_fondo");
  body.classList.toggle("active_fondo");

};



const menuBtn = document.querySelector(".cont_Boton_menu");
const nav = document.querySelector(".navigation");

// Toggle del menú
menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  nav.classList.toggle("open");
});

// Cierra el menú al hacer clic en un enlace
document.querySelectorAll(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("active");
    nav.classList.remove("open");
  });
});

document.querySelectorAll(".R_social_nav a[href='#']").forEach(link => {
  link.addEventListener("click", event => event.preventDefault());
});

const backToTopButton = document.querySelector(".back-to-top");
if (backToTopButton) {
  function updateBackToTopVisibility() {
    const isVisible = window.scrollY > 300;
    backToTopButton.classList.toggle("is-visible", isVisible);
    backToTopButton.setAttribute("aria-hidden", String(!isVisible));
    backToTopButton.tabIndex = isVisible ? 0 : -1;
  }

  window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
  updateBackToTopVisibility();

  backToTopButton.addEventListener("click", () => {
    const reduceMotion = typeof window.matchMedia === "function"
      && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
}



//* barra de navegacion lateral*//

const list = document.querySelectorAll(".list");
function activar_links() {
  list.forEach((item) =>
    item.classList.remove("active"))

  this.classList.add("active")
}
list.forEach((item) =>
  item.addEventListener("click", activar_links))



/**++++++++++++++++++slider CARDS++++++++++++++++++++ */

const projectSlider = document.getElementById("slide_cards");
const previousProjectButton = document.getElementById("prev");
const nextProjectButton = document.getElementById("next");

if (projectSlider && previousProjectButton && nextProjectButton) {
  function loadProjectCardImage(card) {
    const image = card.dataset.backgroundImage;
    if (!image) return;
    card.style.backgroundImage = `url("${image}")`;
    delete card.dataset.backgroundImage;
    projectImageObserver?.unobserve(card);
  }

  const projectImageObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || getComputedStyle(entry.target).opacity === "0") return;
        loadProjectCardImage(entry.target);
      });
    }, { rootMargin: "200px" })
    : null;

  projectSlider.querySelectorAll(".item[data-background-image]").forEach(card => {
    if (projectImageObserver) {
      projectImageObserver.observe(card);
    } else {
      loadProjectCardImage(card);
    }
  });

  function loadVisibleProjectImages() {
    projectSlider.querySelectorAll(".item[data-background-image]").forEach(card => {
      if (getComputedStyle(card).opacity !== "0") loadProjectCardImage(card);
    });
  }

  function moveProject(direction) {
    const cards = Array.from(projectSlider.children)
      .filter(card => card.classList.contains("item"));

    if (cards.length < 2) {
      console.error("No se pudo mover el slider de proyectos: faltan tarjetas.");
      return;
    }

    if (direction > 0) {
      projectSlider.append(cards[0]);
    } else {
      projectSlider.prepend(cards[cards.length - 1]);
    }
    loadVisibleProjectImages();
  }

  previousProjectButton.addEventListener("click", () => moveProject(-1));
  nextProjectButton.addEventListener("click", () => moveProject(1));
} else {
  console.error("No se pudo inicializar el slider de proyectos: faltan controles.");
}

// Slider de inicio: avance automático con controles manuales.
(function () {
  const track = document.querySelector(".container-all .slide");
  const slides = track ? track.querySelectorAll(".item-slide") : [];
  const paginationButtons = document.querySelectorAll(".pagination .pagination-item");
  const previousButton = document.querySelector(".inicio_slider_prev");
  const nextButton = document.querySelector(".inicio_slider_next");

  if (!track || !slides.length || paginationButtons.length !== slides.length || !previousButton || !nextButton) {
    console.error("No se pudo inicializar el slider de inicio: faltan elementos de control.");
    return;
  }

  const transitionDuration = 600;
  const pauseDuration = 4400;
  let currentIndex = 0;
  let autoplayTimer;

  function scheduleNext(delay) {
    clearTimeout(autoplayTimer);
    autoplayTimer = setTimeout(() => moveTo(currentIndex + 1), delay);
  }

  function updatePagination() {
    paginationButtons.forEach((button, index) => {
      if (index === currentIndex) {
        button.setAttribute("aria-current", "true");
      } else {
        button.removeAttribute("aria-current");
      }
    });
  }

  function moveTo(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;
    updatePagination();
    scheduleNext(transitionDuration + pauseDuration);
  }

  previousButton.addEventListener("click", () => moveTo(currentIndex - 1));
  nextButton.addEventListener("click", () => moveTo(currentIndex + 1));
  paginationButtons.forEach((button, index) => {
    button.addEventListener("click", () => moveTo(index));
  });

  let touchStart = null;
  track.addEventListener("touchstart", event => {
    if (event.touches.length !== 1) {
      touchStart = null;
      return;
    }

    touchStart = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY
    };
  }, { passive: true });

  track.addEventListener("touchend", event => {
    if (!touchStart) return;

    const deltaX = event.changedTouches[0].clientX - touchStart.x;
    const deltaY = event.changedTouches[0].clientY - touchStart.y;
    touchStart = null;

    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    moveTo(currentIndex + (deltaX < 0 ? 1 : -1));
  }, { passive: true });

  track.addEventListener("touchcancel", () => {
    touchStart = null;
  }, { passive: true });

  track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;
  updatePagination();
  scheduleNext(pauseDuration);
})();

const contactoForm = document.getElementById("contacto-formulario");
const contactoEnvioEstado = document.getElementById("contacto-envio-estado");

if (contactoForm && contactoEnvioEstado) {
  contactoForm.addEventListener("submit", event => {
    event.preventDefault();
    contactoEnvioEstado.replaceChildren();

    const formData = new FormData(contactoForm);
    const tipoProyecto = contactoForm.querySelector('select[name="tipo-proyecto"]');
    if (!tipoProyecto || !tipoProyecto.value) {
      contactoEnvioEstado.textContent = "Selecciona un tipo de proyecto.";
      tipoProyecto?.focus();
      return;
    }

    const nombre = String(formData.get("nombre") || "").trim();
    const correo = String(formData.get("correo") || "").trim();
    const telefono = String(formData.get("telefono") || "").trim();
    const mensaje = String(formData.get("mensaje") || "").trim();
    const detalles = [
      "Hola, quiero recibir información para un proyecto.",
      "",
      `Nombre: ${nombre}`,
      `Correo: ${correo}`,
      ...(telefono ? [`Teléfono: ${telefono}`] : []),
      `Tipo de proyecto: ${tipoProyecto.selectedOptions[0].textContent.trim()}`,
      `Mensaje: ${mensaje}`
    ].join("\n");
    const whatsappUrl = `https://wa.me/573028463974?text=${encodeURIComponent(detalles)}`;
    const whatsappWindow = window.open(whatsappUrl, "_blank");

    if (whatsappWindow) {
      whatsappWindow.opener = null;
      contactoEnvioEstado.textContent = "WhatsApp se abrió con tus datos. Revisa el mensaje y pulsa Enviar.";
      return;
    }

    contactoEnvioEstado.append("El navegador bloqueó la ventana. ");
    const whatsappLink = document.createElement("a");
    whatsappLink.href = whatsappUrl;
    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener noreferrer";
    whatsappLink.textContent = "Abrir WhatsApp con el mensaje";
    contactoEnvioEstado.append(whatsappLink);
  });
}

document.querySelectorAll('.btn_visitar_proyecto').forEach(button => {
  button.addEventListener('click', () => {
    window.location.assign(button.dataset.url);
  });
});






/** INCREMENTADORES PROYECTOS */
let numero_pro = 0;
const valorMaximo_pro = 123;
const Number_incrementadores_proyectos = document.getElementById('Number_incrementadores_proyectos');

function incrementarYMostrar_proy() {
  numero_pro++;
  if (numero_pro <= valorMaximo_pro) {
    Number_incrementadores_proyectos.textContent = numero_pro;
  }
  if (numero_pro > valorMaximo_pro) {
    numero_pro = 0;
    setTimeout(incrementarYMostrar_proy, 2500); // Pausa de 2 segundos antes de reiniciar
  } else {
    setTimeout(incrementarYMostrar_proy, 15); // Incrementa cada segundo (1000 ms)
  }
}

incrementarYMostrar_proy();


/** INCREMENTADORES RESEÑAS */
let numero_reseñas = 0;
const valorMaximo_reseñas = 62;
const Number_incrementadores_reseñas = document.getElementById('Number_incrementadores_reseñas');

function incrementarYMostrar_reseñas() {
  numero_reseñas++;
  if (numero_reseñas <= valorMaximo_reseñas) {
    Number_incrementadores_reseñas.textContent = numero_reseñas;
  }
  if (numero_reseñas > valorMaximo_reseñas) {
    numero_reseñas = 0;
    setTimeout(incrementarYMostrar_reseñas, 2000); // Pausa de 2 segundos antes de reiniciar
  } else {
    setTimeout(incrementarYMostrar_reseñas, 15); // Incrementa cada segundo (1000 ms)
  }
}

incrementarYMostrar_reseñas();
/** INCREMENTADORES SEGUIDORES */
let numero_seguidores = 700;
const valorMaximo_seguidores = 845;
const Number_incrementadores_seguidores = document.getElementById('Number_incrementadores_seguidores');

function incrementarYMostrar_seguidores() {
  numero_seguidores++;
  if (numero_seguidores <= valorMaximo_seguidores) {
    Number_incrementadores_seguidores.textContent = numero_seguidores;
  }
  if (numero_seguidores > valorMaximo_seguidores) {
    numero_seguidores = 700;
    setTimeout(incrementarYMostrar_seguidores, 3000); // Pausa de 2 segundos antes de reiniciar
  } else {
    setTimeout(incrementarYMostrar_seguidores, 2); // Incrementa cada segundo (1000 ms)
  }
}

incrementarYMostrar_seguidores();


/**  CONTEOL DE ANIMACION ACTIVE EN MOBIL */

const finalLayers = document.querySelector('.final__layers');

finalLayers.addEventListener('click', () => {
  finalLayers.classList.toggle('active');
});

/**  ANIMACIONES QUE SE ACTIVAN CON SCROOL */


/** SLIDER DE VIDEOS GALERÍA **/
(function() {
  const videos = document.querySelectorAll('.slider_video');
  const dots = document.querySelectorAll('.slider_dot');
  const prevBtn = document.querySelector('.slider_btn.prev');
  const nextBtn = document.querySelector('.slider_btn.next');
  let current = 0;

  function showVideo(idx) {
    videos.forEach((v, i) => {
      v.classList.toggle('active', i === idx);
      if (i !== idx) {
        v.pause();
        v.currentTime = 0;
      }
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    current = idx;
    // Reproducir el video activo
    if (videos[idx]) {
      videos[idx].play();
    }
  }

  prevBtn && prevBtn.addEventListener('click', () => {
    let idx = (current - 1 + videos.length) % videos.length;
    showVideo(idx);
  });
  nextBtn && nextBtn.addEventListener('click', () => {
    let idx = (current + 1) % videos.length;
    showVideo(idx);
  });
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => showVideo(idx));
  });

  // Swipe en móvil
  let startX = null;
  const wrapper = document.querySelector('.slider_videos_wrapper');
  if(wrapper) {
    wrapper.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
    });
    wrapper.addEventListener('touchend', e => {
      if(startX === null) return;
      let dx = e.changedTouches[0].clientX - startX;
      if(Math.abs(dx) > 40) {
        if(dx > 0) prevBtn.click();
        else nextBtn.click();
      }
      startX = null;
    });
  }

  // Inicializar
  showVideo(0);
})();

// === SLIDER DE IMÁGENES GALERÍA CON GLASSMORPHISM ===
(function() {
  const imagenes = document.querySelectorAll('.slider_imagen');
  const btnPrev = document.querySelector('.slider_img_btn.prev');
  const btnNext = document.querySelector('.slider_img_btn.next');
  const dots = document.querySelectorAll('.slider_img_dot');
  let current = 0;
  let autoplayInterval = null;
  const AUTOPLAY_DELAY = 4000;

  function showImagen(idx) {
    const image = imagenes[idx];
    if (image && image.dataset.src) {
      image.src = image.dataset.src;
      delete image.dataset.src;
    }

    imagenes.forEach((img, i) => {
      img.classList.toggle('active', i === idx);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === idx);
    });
    current = idx;
  }

  function nextImagen() {
    let idx = (current + 1) % imagenes.length;
    showImagen(idx);
  }

  function prevImagen() {
    let idx = (current - 1 + imagenes.length) % imagenes.length;
    showImagen(idx);
  }

  function startAutoplay() {
    if (autoplayInterval) clearInterval(autoplayInterval);
    autoplayInterval = setInterval(nextImagen, AUTOPLAY_DELAY);
  }

  btnPrev.addEventListener('click', function() {
    prevImagen();
    startAutoplay();
  });
  btnNext.addEventListener('click', function() {
    nextImagen();
    startAutoplay();
  });
  dots.forEach((dot, i) => {
    dot.addEventListener('click', function() {
      showImagen(i);
      startAutoplay();
    });
  });

  // Iniciar autoplay al cargar
  showImagen(0);
  const gallery = document.querySelector('.slider_imagenes_wrapper');
  if ("IntersectionObserver" in window && gallery) {
    const galleryObserver = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      startAutoplay();
      galleryObserver.disconnect();
    }, { rootMargin: "200px" });
    galleryObserver.observe(gallery);
  } else {
    startAutoplay();
  }
})();

// === SLIDER VERTICAL AUTOMÁTICO UI/UX EN ACERCA ===
(function() {
  const slides = document.querySelectorAll('.acerca_uiux_slide');
  let current = 0;
  const DELAY = 3500;
  function showSlide(idx) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === idx);
    });
    current = idx;
  }
  function nextSlide() {
    let idx = (current + 1) % slides.length;
    showSlide(idx);
  }
  setInterval(nextSlide, DELAY);
  showSlide(0);
})();

// Cerrar menú lateral móvil al hacer clic en el overlay
const menuOverlay = document.querySelector('.menu_overlay');
if(menuOverlay && navigation) {
  menuOverlay.addEventListener('click', () => {
    navigation.classList.remove('open');
    if(icon) icon.classList.remove('open');
  });
}

// Reseñas guardadas únicamente en el navegador actual.
(function () {
  const form = document.getElementById("form_comentario");
  const list = document.getElementById("lista_comentarios");
  const status = document.getElementById("comentario_estado");
  const photoInput = document.getElementById("comentario_foto");
  const storageKey = "biggers_comentarios_locales";

  if (!form || !list || !status || !photoInput) return;

  function showStatus(message) {
    status.textContent = message;
  }

  function createReviewCard(review) {
    const card = document.createElement("article");
    card.className = "tarjeta_comentario";

    const person = document.createElement("div");
    person.className = "comentario_persona";
    const avatar = document.createElement("img");
    avatar.src = review.photo || "./video/LOGO_BIGGERS.gif";
    avatar.alt = review.photo ? `Foto de perfil de ${review.name}` : "Avatar de Biggers";
    const personInfo = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = review.name;
    const service = document.createElement("span");
    service.textContent = review.service;
    personInfo.append(name, service);
    person.append(avatar, personInfo);

    const stars = document.createElement("div");
    stars.className = "comentario_estrellas";
    stars.textContent = `${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}`;
    stars.setAttribute("aria-label", `${review.rating} de 5 estrellas`);

    const text = document.createElement("p");
    text.textContent = `“${review.comment}”`;
    const date = document.createElement("span");
    date.className = "comentario_muestra";
    date.textContent = review.date;

    card.append(person, stars, text, date);
    return card;
  }

  function loadReviews() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (!Array.isArray(saved)) throw new Error("Formato de reseñas inválido.");
      saved.slice().reverse().forEach(review => list.prepend(createReviewCard(review)));
    } catch (error) {
      showStatus("No se pudieron cargar las opiniones guardadas en este navegador.");
      console.error("Error al cargar las opiniones locales:", error);
    }
  }

  function readPhoto(file) {
    if (!file) return Promise.resolve("");
    if (!file.type.startsWith("image/")) {
      return Promise.reject(new Error("El archivo seleccionado no es una imagen."));
    }
    if (file.size > 600 * 1024) {
      return Promise.reject(new Error("La foto debe pesar 600 KB o menos."));
    }

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("No se pudo leer la foto seleccionada."));
      reader.readAsDataURL(file);
    });
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    showStatus("");

    const formData = new FormData(form);
    const rating = Number(formData.get("calificacion"));
    if (!rating || rating < 1 || rating > 5) {
      showStatus("Selecciona una calificación de 1 a 5 estrellas.");
      return;
    }

    try {
      const photo = await readPhoto(photoInput.files[0]);
      const review = {
        name: String(formData.get("nombre")).trim(),
        service: String(formData.get("servicio")),
        rating,
        comment: String(formData.get("comentario")).trim(),
        photo,
        date: new Date().toLocaleDateString("es-CO", {
          year: "numeric",
          month: "short",
          day: "numeric"
        })
      };

      if (!review.name || !review.comment) {
        showStatus("Completa tu nombre y comentario antes de publicar.");
        return;
      }

      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (!Array.isArray(saved)) throw new Error("Formato de reseñas inválido.");
      saved.push(review);
      localStorage.setItem(storageKey, JSON.stringify(saved));
      list.prepend(createReviewCard(review));
      form.reset();
      showStatus("¡Gracias! Tu opinión quedó guardada en este navegador.");
    } catch (error) {
      showStatus(error.message || "No se pudo guardar la opinión. Revisa el espacio disponible del navegador.");
      console.error("Error al guardar la opinión local:", error);
    }
  });

  loadReviews();
})();

