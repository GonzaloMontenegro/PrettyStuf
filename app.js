/**
 * MAISON ATELIER - Script Principal
 * Gestión centralizada de colección, catálogo dinámico, sincronización de formularios
 * y generación de Ficha de Reserva en Canvas para Instagram.
 */

// 1. CONFIGURACIÓN EDITABLE
const CONFIG = {
  NOMBRE_MARCA: "pretty stuff",
  USUARIO_INSTAGRAM: "prettystuff.oficial", // Reemplaza con tu usuario real (sin @)
};

// 2. ARREGLO CENTRALIZADO DE LAS 5 CARTERAS
// Cada cartera admite de 1 a 3 imágenes en el array 'imagenes'.
const CARTERAS = [
  {
    id: 1,
    nombre: "Diva Pink Vintage 2000",
    precio: 2690,
    moneda: "€",
    material: "Piel grabada rosa pastel · Herrajes metálicos plateados con logo de autor",
    estado: "Disponible",
    imagenes: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80"
    ],
    descripcion: "Silueta escultórica inspirada en la era John Galliano. Cierre metálico de alta orfebrería."
  },
  {
    id: 2,
    nombre: "Baguette Noire Atelier",
    precio: 1450,
    moneda: "€",
    material: "Cuero vacuno graneado italiano · Forro de gamuza interior",
    estado: "Disponible",
    imagenes: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80"
    ],
    descripcion: "Clásico contemporáneo para llevar bajo el hombro con estructura limpia y atemporal."
  },
  {
    id: 3,
    nombre: "Mini Satchel Écru",
    precio: 1200,
    moneda: "€",
    material: "Cuero curtido vegetal tono crudo · Detalles de costura a mano",
    estado: "Agotada",
    imagenes: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80"
    ],
    descripcion: "Proporción mini con compartimentos funcionales. Disponible únicamente por encargo personalizado."
  },
  {
    id: 4,
    nombre: "Tote Pleated Sand",
    precio: 1850,
    moneda: "€",
    material: "Piel flexible con plisado artesanal · Herrajes dorados mate",
    estado: "Disponible",
    imagenes: [
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80"
    ],
    descripcion: "Volumen suave y tacto sedoso con capacidad amplia para uso diario y ocasiones especiales."
  },
  {
    id: 5,
    nombre: "Pouch Metal Étoile",
    precio: 980,
    moneda: "€",
    material: "Seda tornasolada con apliques de pedrería y cadena desmontable",
    estado: "Agotada",
    imagenes: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
    ],
    descripcion: "Pieza de noche de brillo sutil. Edición de confección artesanal limitada."
  }
];

// Estado global de la aplicación
let carteraSeleccionadaId = null;
let ultimaReserva = null;

// Elementos del DOM
const gridCarteras = document.getElementById('grid-carteras');
const selectorMiniaturas = document.getElementById('selector-miniaturas');
const inputCarteraId = document.getElementById('cartera_id');
const infoCarteraSeleccionada = document.getElementById('cartera-seleccionada-info');
const formularioReserva = document.getElementById('formulario-reserva');

const modalConfirmacion = document.getElementById('modal-confirmacion');
const btnCerrarModal = document.getElementById('btn-cerrar-modal');
const canvasFicha = document.getElementById('canvas-ficha');
const resumenCodigo = document.getElementById('resumen-codigo');
const resumenTexto = document.getElementById('resumen-texto');
const btnDescargarFicha = document.getElementById('btn-descargar-ficha');
const btnCopiarMensaje = document.getElementById('btn-copiar-mensaje');
const btnCopiarLabel = document.getElementById('btn-copiar-label');
const linkInstagramDm = document.getElementById('link-instagram-dm');

// 3. RENDERIZAR CATÁLOGO
function renderCatalogo() {
  gridCarteras.innerHTML = '';

  CARTERAS.forEach(cartera => {
    const isDisponible = cartera.estado === "Disponible";
    const badgeClase = isDisponible ? "badge-disponible" : "badge-agotada";
    const badgeTexto = isDisponible ? "Disponible" : "Agotada · Encargo";
    const botonTexto = isDisponible ? "Reservar Esta Pieza" : "Pedir por Encargo";
    const imagenesLista = cartera.imagenes && cartera.imagenes.length ? cartera.imagenes : [cartera.imagen];

    const card = document.createElement('article');
    card.className = "group bg-white border border-stone-200/80 flex flex-col justify-between hover:border-stone-400 transition-all duration-300";

    // Generar slides de imágenes
    const slidesHTML = imagenesLista.map((imgUrl, index) => `
      <div class="slide-item relative w-full h-full flex-shrink-0">
        <img src="${imgUrl}" alt="${cartera.nombre} - vista ${index + 1}" 
             loading="lazy"
             onclick="abrirZoomModal('${imgUrl}', '${cartera.nombre} - Detalle ${index + 1}')"
             class="w-full h-full object-cover object-center zoom-trigger hover:opacity-95 transition-opacity"
             onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'w-full h-full img-fallback p-6 text-center\\'><span>${cartera.nombre}</span></div>';">
      </div>
    `).join('');

    // Generar puntos indicadores (solo si hay más de 1 imagen)
    const tieneMultiples = imagenesLista.length > 1;
    const dotsHTML = tieneMultiples ? `
      <div class="flex items-center justify-center gap-1.5 py-2.5 bg-white border-b border-stone-100">
        ${imagenesLista.map((_, i) => `
          <button type="button" 
                  aria-label="Ver imagen ${i + 1}"
                  class="dot-indicador ${i === 0 ? 'activo' : ''}" 
                  onclick="irASlide(${cartera.id}, ${i})"></button>
        `).join('')}
      </div>
    ` : '';

    card.innerHTML = `
      <div>
        <!-- Contenedor del Slider con soporte táctil -->
        <div class="relative w-full aspect-[4/5] bg-stone-100 overflow-hidden">
          <div id="slider-${cartera.id}" class="slider-cartera w-full h-full" onscroll="actualizarPuntosEnScroll(${cartera.id})">
            ${slidesHTML}
          </div>
          
          <span class="absolute top-3 left-3 z-10 text-[11px] uppercase tracking-wider font-medium px-2.5 py-1 ${badgeClase}">
            ${badgeTexto}
          </span>

          <span class="absolute bottom-3 right-3 z-10 text-[10px] uppercase tracking-wider bg-black/60 text-white px-2 py-0.5 rounded backdrop-blur-sm pointer-events-none flex items-center gap-1">
            <span>🔍</span> zoom
          </span>
        </div>

        <!-- Indicador de puntos (dots) idéntico a Dior Galliano -->
        ${dotsHTML}

        <!-- Información -->
        <div class="p-6">
          <div class="flex justify-between items-baseline mb-2">
            <h3 class="font-serif text-xl text-brand-dark">${cartera.nombre}</h3>
            <span class="text-sm font-medium tracking-tight text-stone-900">${cartera.moneda}${cartera.precio.toLocaleString()}</span>
          </div>
          <p class="text-xs text-stone-500 mb-3 leading-relaxed">${cartera.material}</p>
          <p class="text-xs text-stone-600 font-light leading-relaxed">${cartera.descripcion}</p>
        </div>
      </div>

      <div class="p-6 pt-0">
        <button type="button" 
                onclick="seleccionarCarteraYScrollear(${cartera.id})"
                class="w-full py-3 text-xs uppercase tracking-widest border border-stone-300 hover:border-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-200">
          ${botonTexto}
        </button>
      </div>
    `;

    gridCarteras.appendChild(card);
  });
}

// Control del carrusel por clics en puntos
function irASlide(carteraId, slideIndex) {
  const slider = document.getElementById(`slider-${carteraId}`);
  if (!slider) return;
  const anchoSlide = slider.offsetWidth;
  slider.scrollTo({
    left: anchoSlide * slideIndex,
    behavior: 'smooth'
  });
}

// Actualizar el punto activo durante el scroll / swipe con el dedo
function actualizarPuntosEnScroll(carteraId) {
  const slider = document.getElementById(`slider-${carteraId}`);
  if (!slider) return;
  const card = slider.closest('article');
  if (!card) return;
  
  const indice = Math.round(slider.scrollLeft / slider.offsetWidth);
  const dots = card.querySelectorAll('.dot-indicador');
  dots.forEach((dot, i) => {
    if (i === indice) {
      dot.classList.add('activo');
    } else {
      dot.classList.remove('activo');
    }
  });
}

// 4. RENDERIZAR SELECTOR DE MINIATURAS EN EL FORMULARIO
function renderSelectorMiniaturas() {
  selectorMiniaturas.innerHTML = '';

  CARTERAS.forEach(cartera => {
    const isDisponible = cartera.estado === "Disponible";
    const imagenPrincipal = cartera.imagenes ? cartera.imagenes[0] : cartera.imagen;
    const miniatura = document.createElement('button');
    miniatura.type = "button";
    miniatura.id = `miniatura-${cartera.id}`;
    miniatura.className = `miniatura-cartera p-2 border border-stone-200 text-left flex flex-col items-center gap-1.5 cursor-pointer bg-white hover:border-stone-400 snap-start flex-shrink-0 w-full`;
    
    miniatura.innerHTML = `
      <div class="w-full aspect-square bg-stone-100 overflow-hidden rounded-sm">
        <img src="${imagenPrincipal}" alt="${cartera.nombre}" class="w-full h-full object-cover"
             onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'w-full h-full flex items-center justify-center text-[10px] text-stone-400 font-serif\\'>Maison</div>';">
      </div>
      <span class="text-[11px] font-medium text-stone-800 text-center leading-tight line-clamp-1">${cartera.nombre}</span>
      <span class="text-[10px] ${isDisponible ? 'text-emerald-700' : 'text-amber-700'} font-medium">
        ${isDisponible ? 'Stock' : 'Encargo'}
      </span>
    `;

    miniatura.addEventListener('click', () => {
      establecerCarteraSeleccionada(cartera.id);
    });

    selectorMiniaturas.appendChild(miniatura);
  });
}

// 5. SELECCIÓN Y SINCRONIZACIÓN
function establecerCarteraSeleccionada(id) {
  carteraSeleccionadaId = id;
  inputCarteraId.value = id;

  const cartera = CARTERAS.find(c => c.id === id);

  // Actualizar estilos de miniaturas activas
  document.querySelectorAll('.miniatura-cartera').forEach(el => el.classList.remove('seleccionada'));
  const miniaturaActiva = document.getElementById(`miniatura-${id}`);
  if (miniaturaActiva) miniaturaActiva.classList.add('seleccionada');

  // Actualizar texto explicativo
  if (cartera) {
    infoCarteraSeleccionada.textContent = `Seleccionada: ${cartera.nombre} (${cartera.moneda}${cartera.precio}) · Estado: ${cartera.estado}`;
    
    // Auto-seleccionar tipo de solicitud si está agotada
    const radios = document.getElementsByName('tipo_solicitud');
    if (cartera.estado === 'Agotada') {
      radios[1].checked = true; // "Encargo / Lista de espera"
    } else {
      radios[0].checked = true; // "Reserva inmediata"
    }
  }
}

function seleccionarCarteraYScrollear(id) {
  establecerCarteraSeleccionada(id);
  const seccionReserva = document.getElementById('reserva');
  if (seccionReserva) {
    seccionReserva.scrollIntoView({ behavior: 'smooth' });
  }
}

// 6. GENERAR FICHA VISUAL CON CANVAS
function dibujarFichaEnCanvas(reserva, callback) {
  const ctx = canvasFicha.getContext('2d');
  const width = canvasFicha.width;
  const height = canvasFicha.height;

  // Fondo boutique en rosa pale exacto
  ctx.fillStyle = '#FFF1F5';
  ctx.fillRect(0, 0, width, height);

  // Marco elegante en rosa suave
  ctx.strokeStyle = '#FAD2DF';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, width - 40, height - 40);

  // Encabezado con tipografía estilo curly
  ctx.textAlign = 'center';
  ctx.fillStyle = '#1C1917';
  ctx.font = 'normal 32px "Henny Penny", "Emilys Candy", cursive, sans-serif';
  ctx.fillText('pretty stuff', width / 2, 72);

  ctx.fillStyle = '#C76A86';
  ctx.font = '500 11px "Inter", sans-serif';
  ctx.fillText('BEAUTY & BRAINS · FICHA DE RESERVA', width / 2, 98);

  // Línea divisoria
  ctx.strokeStyle = '#F8CCD9';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(60, 115);
  ctx.lineTo(width - 60, 115);
  ctx.stroke();

  // Cargar imagen de la cartera para dibujarla en el canvas
  const img = new Image();
  img.crossOrigin = 'anonymous';

  img.onload = () => {
    dibujarContenidoFicha(img);
    if (callback) callback();
  };

  img.onerror = () => {
    // Si la imagen falla por CORS o no existe, dibujamos un contenedor elegante de fallback
    dibujarContenidoFicha(null);
    if (callback) callback();
  };

  img.src = (reserva.cartera.imagenes && reserva.cartera.imagenes.length) ? reserva.cartera.imagenes[0] : reserva.cartera.imagen;

  function dibujarContenidoFicha(imagenObj) {
    const boxX = 60;
    const boxY = 135;
    const boxW = width - 120;
    const boxH = 300;

    if (imagenObj) {
      // Dibujar imagen centrada y recortada en el contenedor
      ctx.save();
      ctx.beginPath();
      ctx.rect(boxX, boxY, boxW, boxH);
      ctx.clip();
      ctx.drawImage(imagenObj, boxX, boxY, boxW, boxH);
      ctx.restore();
    } else {
      ctx.fillStyle = '#EFE9DF';
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.fillStyle = '#736B63';
      ctx.font = 'italic 20px "Playfair Display", serif';
      ctx.fillText(reserva.cartera.nombre, width / 2, boxY + 155);
    }

    // Borde de la imagen
    ctx.strokeStyle = '#E5DCD0';
    ctx.lineWidth = 1;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    // Datos del Producto
    ctx.textAlign = 'center';
    ctx.fillStyle = '#1C1917';
    ctx.font = 'bold 22px "Playfair Display", serif';
    ctx.fillText(reserva.cartera.nombre, width / 2, 475);

    ctx.fillStyle = '#44403C';
    ctx.font = '600 16px "Inter", sans-serif';
    ctx.fillText(`${reserva.cartera.moneda}${reserva.cartera.precio.toLocaleString()} · ${reserva.cartera.estado}`, width / 2, 502);

    // Cuadro de Detalles de Reserva
    const detalleY = 530;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(60, detalleY, width - 120, 125);
    ctx.strokeStyle = '#E2D9CC';
    ctx.strokeRect(60, detalleY, width - 120, 125);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#78716C';
    ctx.font = '11px "Inter", sans-serif';

    const fila1 = detalleY + 30;
    const fila2 = detalleY + 60;
    const fila3 = detalleY + 90;

    ctx.fillText('CÓDIGO DE RESERVA:', 80, fila1);
    ctx.fillText('CLIENTE / INSTAGRAM:', 80, fila2);
    ctx.fillText('TIPO DE SOLICITUD:', 80, fila3);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#1C1917';
    ctx.font = '600 12px "Inter", monospace';
    ctx.fillText(reserva.codigo, width - 80, fila1);
    ctx.fillText(`@${reserva.instagram}`, width - 80, fila2);

    ctx.font = '500 12px "Inter", sans-serif';
    ctx.fillText(reserva.tipoSolicitud, width - 80, fila3);

    // Pie de Ficha
    ctx.textAlign = 'center';
    ctx.fillStyle = '#A8A29E';
    ctx.font = '11px "Inter", sans-serif';
    ctx.fillText(`Envía esta ficha a @${CONFIG.USUARIO_INSTAGRAM} para validar tu solicitud.`, width / 2, 700);
  }
}

// Función de sanitización para prevenir inyección XSS
function sanitizarTexto(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// 7. GESTIÓN DEL ENVÍO DEL FORMULARIO
formularioReserva.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!carteraSeleccionadaId) {
    alert("Por favor selecciona una de las 5 carteras antes de continuar.");
    return;
  }

  const cartera = CARTERAS.find(c => c.id === parseInt(carteraSeleccionadaId));
  const rawNombre = document.getElementById('nombre').value.trim();
  const rawInstagram = document.getElementById('instagram').value.trim().replace(/^@/, '');
  const tipoSolicitud = document.querySelector('input[name="tipo_solicitud"]:checked').value;
  const rawComentarios = document.getElementById('comentarios').value.trim();

  // Validaciones de seguridad en JS
  const regexNombre = /^[A-Za-zÀ-ÿ\s]{2,60}$/;
  const regexInstagram = /^[A-Za-z0-9._]{1,30}$/;

  if (!regexNombre.test(rawNombre)) {
    alert("El nombre contiene caracteres inválidos o es demasiado corto.");
    return;
  }

  if (!regexInstagram.test(rawInstagram)) {
    alert("El usuario de Instagram ingresado no es válido (máx. 30 caracteres alfanuméricos, puntos o guiones bajos).");
    return;
  }

  // Sanitización de datos
  const nombre = sanitizarTexto(rawNombre);
  const instagram = sanitizarTexto(rawInstagram);
  const comentarios = sanitizarTexto(rawComentarios);

  // Generación de código único de reserva (ej: MA-8921)
  const codigo = `MA-${Math.floor(1000 + Math.random() * 9000)}`;

  ultimaReserva = {
    codigo,
    nombre,
    instagram,
    tipoSolicitud,
    comentarios,
    cartera,
    fecha: new Date().toLocaleDateString('es-ES')
  };

  // Texto preparado para copiar
  const mensajeFormateado = 
`Hola ${CONFIG.NOMBRE_MARCA}! 👋
Quiero coordinar la reserva de la pieza:

👜 Modelo: ${cartera.nombre}
🏷️ Precio: ${cartera.moneda}${cartera.precio}
📌 Código: ${codigo}
👤 Nombre: ${nombre}
📲 Mi Instagram: @${instagram}
📋 Tipo: ${tipoSolicitud}${comentarios ? `\n💬 Nota: ${comentarios}` : ''}

(Te adjunto también mi ficha visual de reserva descargada).`;

  // Actualizar UI del Modal
  resumenCodigo.textContent = codigo;
  resumenTexto.textContent = mensajeFormateado;
  linkInstagramDm.href = `https://ig.me/m/${CONFIG.USUARIO_INSTAGRAM}`;

  // Dibujar Canvas
  dibujarFichaEnCanvas(ultimaReserva, () => {
    modalConfirmacion.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  });
});

// 8. ACCIONES DEL MODAL
// Cerrar modal
btnCerrarModal.addEventListener('click', () => {
  modalConfirmacion.classList.add('hidden');
  document.body.style.overflow = 'auto';
});

// MODAL DE ZOOM / LIGHTBOX
const modalZoom = document.getElementById('modal-zoom');
const imgZoomDisplay = document.getElementById('img-zoom-display');
const zoomCaption = document.getElementById('zoom-caption');
const btnCerrarZoom = document.getElementById('btn-cerrar-zoom');
let isZoomedIn = false;

function abrirZoomModal(src, titulo) {
  if (!modalZoom || !imgZoomDisplay) return;
  imgZoomDisplay.src = src;
  if (zoomCaption) zoomCaption.textContent = titulo;
  modalZoom.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  isZoomedIn = false;
  imgZoomDisplay.classList.remove('scale-150');
  imgZoomDisplay.classList.add('scale-100');
}

function cerrarZoomModal() {
  if (!modalZoom) return;
  modalZoom.classList.add('hidden');
  document.body.style.overflow = 'auto';
  isZoomedIn = false;
  imgZoomDisplay.classList.remove('scale-150');
  imgZoomDisplay.classList.add('scale-100');
}

if (btnCerrarZoom) {
  btnCerrarZoom.addEventListener('click', cerrarZoomModal);
}

if (modalZoom) {
  modalZoom.addEventListener('click', (e) => {
    if (e.target === modalZoom || e.target === btnCerrarZoom) {
      cerrarZoomModal();
    }
  });
}

// Toggle zoom 1.5x al hacer clic en la imagen abierta
if (imgZoomDisplay) {
  imgZoomDisplay.addEventListener('click', (e) => {
    e.stopPropagation();
    isZoomedIn = !isZoomedIn;
    if (isZoomedIn) {
      imgZoomDisplay.classList.remove('scale-100', 'cursor-zoom-in');
      imgZoomDisplay.classList.add('scale-150', 'cursor-zoom-out');
    } else {
      imgZoomDisplay.classList.remove('scale-150', 'cursor-zoom-out');
      imgZoomDisplay.classList.add('scale-100', 'cursor-zoom-in');
    }
  });
}

// Cerrar modales con tecla Escape
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    cerrarZoomModal();
    if (modalConfirmacion) {
      modalConfirmacion.classList.add('hidden');
      document.body.style.overflow = 'auto';
    }
  }
});

// Descargar Ficha como PNG
btnDescargarFicha.addEventListener('click', () => {
  if (!ultimaReserva) return;
  const enlace = document.createElement('a');
  enlace.download = `Ficha-Reserva-${ultimaReserva.codigo}.png`;
  enlace.href = canvasFicha.toDataURL('image/png');
  enlace.click();
});

// Copiar Mensaje al Portapapeles
btnCopiarMensaje.addEventListener('click', async () => {
  if (!resumenTexto.textContent) return;
  try {
    await navigator.clipboard.writeText(resumenTexto.textContent);
    btnCopiarLabel.textContent = "¡Copiado con éxito!";
    setTimeout(() => {
      btnCopiarLabel.textContent = "Copiar Mensaje";
    }, 2500);
  } catch (err) {
    // Fallback manual si clipboard API no estuviera disponible
    const textarea = document.createElement('textarea');
    textarea.value = resumenTexto.textContent;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    btnCopiarLabel.textContent = "¡Copiado con éxito!";
    setTimeout(() => {
      btnCopiarLabel.textContent = "Copiar Mensaje";
    }, 2500);
  }
});

// 9. INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
  renderCatalogo();
  renderSelectorMiniaturas();
  // Seleccionar la primera por defecto para agilizar la interacción
  establecerCarteraSeleccionada(CARTERAS[0].id);
});
