/**
 * MAISON ATELIER - Script Principal
 * Gestión centralizada de colección, catálogo dinámico, sincronización de formularios
 * y generación de Ficha de Reserva en Canvas para Instagram.
 */

// 1. CONFIGURACIÓN EDITABLE
const CONFIG = {
  NOMBRE_MARCA: "pretty stuff",
  USUARIO_INSTAGRAM: "prettystuff.cl", // Usuario oficial de Instagram
  WHATSAPP_NUMERO: "56957243475",     // Número de WhatsApp sin '+'
};

// 2. ARREGLO CENTRALIZADO DE LAS 5 CARTERAS
// Cada cartera admite de 1 a 3 imágenes en el array 'imagenes'.
const CARTERAS = [
  {
    id: 1,
    nombre: "Green Camo Bag",
    precio: 30000,
    moneda: "$",
    material: "Lona estampada camuflaje verde · Asas y detalles en tono crema",
    estado: "Disponible",
    imagenes: [
      "./assets/cartera-1.jpg"
    ],
    tarjetero: {
      nombre: "Tarjetero Green Camo",
      precio: 10000,
      moneda: "$",
      imagen: "./assets/tarjetero-1.jpg"
    },
    descripcion: "Edición estilo bowler con correa desmontable y herrajes metálicos."
  },
  {
    id: 2,
    nombre: "Monita on Pink",
    precio: 30000,
    moneda: "$",
    material: "Lona estampada camuflaje rosa · Detalles en tono crema",
    estado: "Disponible",
    imagenes: [
      "./assets/cartera-2.jpg"
    ],
    tarjetero: {
      nombre: "Tarjetero Monita on Pink",
      precio: 10000,
      moneda: "$",
      imagen: "./assets/tarjetero-2.jpg"
    },
    descripcion: "Diseño exclusivo con ilustración frontal y correa ajustable."
  },
  {
    id: 3,
    nombre: "Chrome Kitty Bag",
    precio: 30000,
    moneda: "$",
    material: "Cuero sintético blanco · Estampado gráfico negro y rosa",
    estado: "Disponible",
    imagenes: [
      "./assets/cartera-3.jpg"
    ],
    tarjetero: {
      nombre: "Tarjetero Chrome Kitty",
      precio: 10000,
      moneda: "$",
      imagen: "./assets/tarjetero-3.jpg"
    },
    descripcion: "Estilo Y2K con tipografía gótica y correa desmontable."
  },
  {
    id: 4,
    nombre: "Pink Rush Camo Bag",
    precio: 30000,
    moneda: "$",
    material: "Lona estampada camuflaje rosa y rojo · Asas en tono crema",
    estado: "Disponible",
    imagenes: [
      "./assets/cartera-4.jpg"
    ],
    tarjetero: {
      nombre: "Tarjetero Pink Rush Camo",
      precio: 10000,
      moneda: "$",
      imagen: "./assets/tarjetero-4.jpg"
    },
    descripcion: "Silueta estructurada ideal para uso diario o de noche."
  },
  {
    id: 5,
    nombre: "Leopard Chrome Kitty Bag",
    precio: 30000,
    moneda: "$",
    material: "Lona estampada animal print · Detalles en tono crema",
    estado: "Agotada",
    imagenes: [
      "./assets/cartera-5.jpg"
    ],
    tarjetero: {
      nombre: "Tarjetero Leopard Chrome",
      precio: 10000,
      moneda: "$",
      imagen: "./assets/tarjetero-5.jpg"
    },
    descripcion: "Edición exclusiva animal print con correa desmontable. Disponible solo por encargo."
  },
  {
    id: 6,
    nombre: "Leopard Gothic Kitty Bag",
    precio: 30000,
    moneda: "$",
    material: "Lona estampada leopardo café y rosa · Herrajes metálicos",
    estado: "Agotada",
    imagenes: [
      "./assets/cartera-6.jpg"
    ],
    tarjetero: {
      nombre: "Tarjetero Green Milo",
      precio: 10000,
      moneda: "$",
      imagen: "./assets/tarjetero-6.jpg"
    },
    descripcion: "Diseño gótico animal print. Disponible solo por encargo."
  },
  {
    id: 7,
    nombre: "Pink Leopard Glasses Bag",
    precio: 30000,
    moneda: "$",
    material: "Lona estampada leopardo rosa · Asas en tono crema",
    estado: "Agotada",
    imagenes: [
      "./assets/cartera-7.jpg"
    ],
    tarjetero: {
      nombre: "Tarjetero Pink Leopard",
      precio: 10000,
      moneda: "$",
      imagen: "./assets/tarjetero-7.jpg"
    },
    descripcion: "Edición leopardo rosa con ilustración frontal. Disponible solo por encargo."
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
const linkWhatsapp = document.getElementById('link-whatsapp');

// 3. RENDERIZAR CATÁLOGO
function renderCatalogo() {
  gridCarteras.innerHTML = '';

  CARTERAS.forEach(cartera => {
    const isDisponible = cartera.estado === "Disponible";
    const badgeHTML = isDisponible ? '' : `
      <span class="absolute top-3 left-3 z-10 text-[11px] uppercase tracking-wider font-medium px-2.5 py-1 badge-agotada">
        Solo Por Encargo
      </span>
    `;
    const botonTexto = isDisponible ? "Reservar Esta Pieza" : "Pedir por Encargo";
    const imagenesLista = cartera.imagenes && cartera.imagenes.length ? cartera.imagenes : [cartera.imagen];

    const card = document.createElement('article');
    card.className = "group bg-transparent flex flex-col justify-between transition-all duration-300";

    // Generar slides de imágenes
    const slidesHTML = imagenesLista.map((imgUrl, index) => `
      <div class="slide-item relative w-full h-full flex-shrink-0">
        <img src="${imgUrl}" alt="${cartera.nombre} - vista ${index + 1}" 
             loading="lazy"
             onclick="abrirZoomModal('${imgUrl}', '${cartera.nombre} - Detalle ${index + 1}')"
             class="w-full h-full object-contain p-4 zoom-trigger hover:opacity-95 transition-opacity"
             onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'w-full h-full img-fallback p-6 text-center\\'><span>${cartera.nombre}</span></div>';">
      </div>
    `).join('');

    // Generar puntos indicadores (solo si hay más de 1 imagen)
    const tieneMultiples = imagenesLista.length > 1;
    const dotsHTML = tieneMultiples ? `
      <div class="flex items-center justify-center gap-1.5 py-2.5 bg-transparent">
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
        <div class="relative w-full aspect-[4/5] bg-white overflow-hidden">
          <div id="slider-${cartera.id}" class="slider-cartera w-full h-full" onscroll="actualizarPuntosEnScroll(${cartera.id})">
            ${slidesHTML}
          </div>
          
          ${badgeHTML}

          <span class="absolute bottom-3 right-3 z-10 text-[10px] uppercase tracking-wider bg-black/60 text-white px-2 py-0.5 rounded backdrop-blur-sm pointer-events-none flex items-center gap-1">
            <span>🔍</span> zoom
          </span>

          ${cartera.tarjetero ? `
            <div onclick="abrirZoomModal('${cartera.tarjetero.imagen}', '${cartera.tarjetero.nombre} (Combo con ${cartera.nombre})')"
                 title="Ver tarjetero a juego"
                 class="absolute bottom-3 left-3 z-10 bg-white/95 p-1 rounded shadow-sm border border-stone-100 cursor-pointer hover:scale-105 transition-transform flex items-center gap-1.5">
              <img src="${cartera.tarjetero.imagen}" alt="${cartera.tarjetero.nombre}" class="w-10 h-10 object-contain">
              <span class="text-[9px] uppercase tracking-wider text-[#D91E77] font-semibold pr-1.5 leading-tight">Combo<br>Tarjetero</span>
            </div>
          ` : ''}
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

      <div class="p-6 pt-0 ${cartera.tarjetero ? 'grid grid-cols-2 gap-2' : ''}">
        <button type="button" 
                onclick="seleccionarCarteraYScrollear(${cartera.id}, false)"
                class="w-full py-3 px-2 text-[11px] uppercase tracking-wider border border-stone-300 hover:border-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-200">
          ${botonTexto}
        </button>
        ${cartera.tarjetero ? `
          <button type="button" 
                  onclick="seleccionarCarteraYScrollear(${cartera.id}, true)"
                  class="w-full py-3 px-2 text-[11px] uppercase tracking-wider bg-[#D91E77] text-white hover:bg-[#B0145F] transition-all duration-200 font-medium">
            Combo + Tarjetero
          </button>
        ` : ''}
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

// 4B. RENDERIZAR SELECTOR DE MINIATURAS DE TARJETEROS EN EL FORMULARIO
function renderSelectorMiniaturasTarjeteros() {
  const cont = document.getElementById('selector-miniaturas-tarjeteros');
  if (!cont) return;
  cont.innerHTML = '';

  CARTERAS.filter(c => c.tarjetero).forEach(cartera => {
    const t = cartera.tarjetero;
    const miniatura = document.createElement('button');
    miniatura.type = "button";
    miniatura.id = `miniatura-tarjetero-${cartera.id}`;
    miniatura.className = `miniatura-tarjetero p-2 border border-stone-200 text-left flex flex-col items-center gap-1.5 cursor-pointer bg-white hover:border-[#D91E77] snap-start flex-shrink-0 w-full transition-all`;

    miniatura.innerHTML = `
      <div class="w-full aspect-square bg-white overflow-hidden rounded-sm">
        <img src="${t.imagen}" alt="${t.nombre}" class="w-full h-full object-contain p-1">
      </div>
      <span class="text-[11px] font-medium text-stone-800 text-center leading-tight line-clamp-1">${t.nombre}</span>
      <span class="text-[10px] text-[#D91E77] font-medium">${cartera.moneda || '$'}${(t.precio || 0).toLocaleString()}</span>
    `;

    miniatura.addEventListener('click', () => {
      toggleTarjeteroSeleccionado(cartera.id);
    });

    cont.appendChild(miniatura);
  });
}

// 5. SELECCIÓN Y SINCRONIZACIÓN
let tarjeteroSeleccionadoId = null;

function actualizarEstilosMiniaturas() {
  document.querySelectorAll('.miniatura-cartera').forEach(el => el.classList.remove('seleccionada'));
  if (carteraSeleccionadaId) {
    const m = document.getElementById(`miniatura-${carteraSeleccionadaId}`);
    if (m) m.classList.add('seleccionada');
  }

  document.querySelectorAll('.miniatura-tarjetero').forEach(el => el.classList.remove('seleccionada'));
  if (tarjeteroSeleccionadoId) {
    const mt = document.getElementById(`miniatura-tarjetero-${tarjeteroSeleccionadoId}`);
    if (mt) mt.classList.add('seleccionada');
  }
}

function obtenerTarjeteroSeleccionado() {
  if (!tarjeteroSeleccionadoId) return null;
  const origen = CARTERAS.find(c => c.id === tarjeteroSeleccionadoId);
  return origen ? { ...origen.tarjetero, moneda: origen.moneda || '$' } : null;
}

function actualizarInfoSeleccion() {
  const cartera = carteraSeleccionadaId ? CARTERAS.find(c => c.id === carteraSeleccionadaId) : null;
  const tarjetero = obtenerTarjeteroSeleccionado();

  if (cartera && tarjetero) {
    const total = cartera.precio + (tarjetero.precio || 0);
    infoCarteraSeleccionada.textContent = `Combo seleccionado: ${cartera.nombre} + ${tarjetero.nombre} (${cartera.moneda}${total.toLocaleString()}) · Estado: ${cartera.estado}`;
  } else if (cartera) {
    infoCarteraSeleccionada.textContent = `Seleccionada: ${cartera.nombre} (${cartera.moneda}${cartera.precio.toLocaleString()}) · Estado: ${cartera.estado}`;
  } else if (tarjetero) {
    infoCarteraSeleccionada.textContent = `Solo Tarjetero seleccionado: ${tarjetero.nombre} (${tarjetero.moneda}${(tarjetero.precio || 0).toLocaleString()}) · Sin cartera`;
  } else {
    infoCarteraSeleccionada.textContent = 'Selecciona una cartera y/o un tarjetero arriba.';
  }
}

function toggleTarjeteroSeleccionado(id) {
  tarjeteroSeleccionadoId = (tarjeteroSeleccionadoId === id) ? null : id;
  actualizarEstilosMiniaturas();
  actualizarInfoSeleccion();
}

function establecerCarteraSeleccionada(id, forzarCombo = null) {
  // Si el usuario vuelve a hacer clic en la misma cartera sin forzar combo, la deselecciona (útil para llevar solo tarjetero)
  if (forzarCombo === null && carteraSeleccionadaId === id) {
    carteraSeleccionadaId = null;
    inputCarteraId.value = '';
  } else {
    carteraSeleccionadaId = id;
    inputCarteraId.value = id;
    const cartera = CARTERAS.find(c => c.id === id);
    if (forzarCombo === true && cartera && cartera.tarjetero) {
      tarjeteroSeleccionadoId = cartera.id;
    } else if (forzarCombo === false) {
      tarjeteroSeleccionadoId = null;
    }
    if (cartera) {
      const radios = document.getElementsByName('tipo_solicitud');
      if (cartera.estado === 'Agotada') {
        radios[1].checked = true;
      } else {
        radios[0].checked = true;
      }
    }
  }
  actualizarEstilosMiniaturas();
  actualizarInfoSeleccion();
}

function seleccionarSoloTarjeteroYScrollear(carteraId) {
  carteraSeleccionadaId = null;
  inputCarteraId.value = '';
  tarjeteroSeleccionadoId = carteraId;
  actualizarEstilosMiniaturas();
  actualizarInfoSeleccion();

  const seccionReserva = document.getElementById('reserva');
  if (seccionReserva) {
    seccionReserva.scrollIntoView({ behavior: 'smooth' });
  }
}

function seleccionarCarteraYScrollear(id, esCombo = false) {
  establecerCarteraSeleccionada(id, esCombo);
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

  // Cargar imagen principal (y secundaria si es combo)
  const srcPrincipal = (reserva.cartera.imagenes && reserva.cartera.imagenes.length) ? reserva.cartera.imagenes[0] : reserva.cartera.imagen;
  const img = new Image();
  img.crossOrigin = 'anonymous';

  const finalizarDibujo = (imagen1, imagen2) => {
    dibujarContenidoFicha(imagen1, imagen2);
    if (callback) callback();
  };

  const cargarSegundaSiCombo = (imagen1) => {
    if (reserva.tarjetero && reserva.tarjetero.imagen) {
      const img2 = new Image();
      img2.crossOrigin = 'anonymous';
      img2.onload = () => finalizarDibujo(imagen1, img2);
      img2.onerror = () => finalizarDibujo(imagen1, null);
      img2.src = reserva.tarjetero.imagen;
    } else {
      finalizarDibujo(imagen1, null);
    }
  };

  img.onload = () => cargarSegundaSiCombo(img);
  img.onerror = () => cargarSegundaSiCombo(null);
  img.src = srcPrincipal;

  function dibujarContenidoFicha(imagenObj, imagenTarjeteroObj) {
    const boxX = 60;
    const boxY = 135;
    const boxW = width - 120;
    const boxH = 300;

    if (imagenObj && imagenTarjeteroObj) {
      // Dibujar ambos productos lado a lado (Combo)
      const mitadW = (boxW - 20) / 2;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.drawImage(imagenObj, boxX + 8, boxY + 25, mitadW - 16, boxH - 50);
      ctx.drawImage(imagenTarjeteroObj, boxX + mitadW + 28, boxY + 55, mitadW - 36, boxH - 110);

      // Signo '+' en el centro
      ctx.fillStyle = '#D91E77';
      ctx.font = 'bold 26px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('+', boxX + boxW / 2, boxY + boxH / 2 + 8);
    } else if (imagenObj) {
      // Dibujar imagen única centrada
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

  const tarjeteroElegido = obtenerTarjeteroSeleccionado();
  if (!carteraSeleccionadaId && !tarjeteroElegido) {
    alert("Por favor selecciona una cartera o un tarjetero antes de continuar.");
    return;
  }

  const cartera = carteraSeleccionadaId ? CARTERAS.find(c => c.id === parseInt(carteraSeleccionadaId)) : null;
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

  const esCombo = Boolean(cartera && tarjeteroElegido);

  let precioFinal = 0;
  let nombreFinal = '';
  let productoBase = null;

  if (tarjeteroElegido && !cartera) {
    precioFinal = tarjeteroElegido.precio || 0;
    nombreFinal = tarjeteroElegido.nombre;
    productoBase = {
      nombre: nombreFinal,
      precio: precioFinal,
      moneda: tarjeteroElegido.moneda || '$',
      estado: 'Disponible',
      imagen: tarjeteroElegido.imagen
    };
  } else {
    precioFinal = esCombo ? cartera.precio + (tarjeteroElegido.precio || 0) : cartera.precio;
    nombreFinal = esCombo ? `${cartera.nombre} + ${tarjeteroElegido.nombre}` : cartera.nombre;
    productoBase = {
      ...cartera,
      nombre: nombreFinal,
      precio: precioFinal
    };
  }

  // Generación de código único de reserva (ej: MA-8921)
  const codigo = `MA-${Math.floor(1000 + Math.random() * 9000)}`;

  ultimaReserva = {
    codigo,
    nombre,
    instagram,
    tipoSolicitud,
    comentarios,
    cartera: productoBase,
    tarjetero: esCombo ? tarjeteroElegido : null,
    fecha: new Date().toLocaleDateString('es-ES')
  };

  // Texto preparado para copiar
  const mensajeFormateado =
    `Hola ${CONFIG.NOMBRE_MARCA}! 👋
Quiero coordinar la reserva de la pieza:

👜 Modelo: ${nombreFinal}
🏷️ Precio: ${productoBase.moneda}${precioFinal.toLocaleString()}
📌 Código: ${codigo}
👤 Nombre: ${nombre}
📲 Mi Instagram: @${instagram}
📋 Tipo: ${tipoSolicitud}${comentarios ? `\n💬 Nota: ${comentarios}` : ''}

(Te adjunto también mi ficha visual de reserva descargada).`;

  // Actualizar UI del Modal
  resumenCodigo.textContent = codigo;
  resumenTexto.textContent = mensajeFormateado;
  linkInstagramDm.href = `https://ig.me/m/${CONFIG.USUARIO_INSTAGRAM}`;
  if (linkWhatsapp) {
    linkWhatsapp.href = `https://wa.me/${CONFIG.WHATSAPP_NUMERO}?text=${encodeURIComponent(mensajeFormateado)}`;
  }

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

// Copiar mensaje automáticamente al hacer clic en "Abrir Instagram DM y Enviar"
if (linkInstagramDm) {
  linkInstagramDm.addEventListener('click', () => {
    if (resumenTexto && resumenTexto.textContent && navigator.clipboard) {
      navigator.clipboard.writeText(resumenTexto.textContent).catch(() => {});
    }
  });
}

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

// 3B. RENDERIZAR SECCIÓN DE TARJETEROS & COMBOS
function renderTarjeteros() {
  const gridTarjeteros = document.getElementById('grid-tarjeteros');
  if (!gridTarjeteros) return;
  gridTarjeteros.innerHTML = '';

  const tarjeteros = CARTERAS.filter(c => c.tarjetero);
  tarjeteros.forEach(cartera => {
    const t = cartera.tarjetero;
    const isDisponible = cartera.estado === "Disponible";
    const badgeTarjetero = isDisponible ? '' : `
      <span class="absolute top-2 left-2 z-10 text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 badge-agotada">
        Solo Por Encargo
      </span>
    `;
    const item = document.createElement('article');
    item.className = "group bg-transparent flex flex-col items-center text-center transition-all duration-300";

    item.innerHTML = `
      <div class="relative w-full aspect-square bg-white overflow-hidden mb-3">
        ${badgeTarjetero}
        <img src="${t.imagen}" alt="${t.nombre}"
             loading="lazy"
             onclick="abrirZoomModal('${t.imagen}', '${t.nombre} · Combo con ${cartera.nombre}')"
             class="w-full h-full object-contain p-3 zoom-trigger hover:scale-105 transition-transform duration-300">
      </div>
      <h3 class="font-serif text-base sm:text-lg text-brand-dark">${t.nombre}</h3>
      ${t.precio !== undefined ? `<p class="text-sm font-medium text-stone-900 mt-0.5">${t.moneda || '$'}${t.precio.toLocaleString()}</p>` : ''}
      <p class="text-[11px] text-[#D91E77] font-medium mt-0.5 mb-3">Hace combo con ${cartera.nombre}</p>
      <button type="button"
              onclick="seleccionarSoloTarjeteroYScrollear(${cartera.id})"
              class="w-full py-2.5 px-3 text-[11px] uppercase tracking-wider border border-stone-300 hover:border-[#D91E77] hover:bg-[#D91E77] hover:text-white transition-all duration-200">
        Reservar Solo Tarjetero
      </button>
    `;

    gridTarjeteros.appendChild(item);
  });
}

// 9. INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
  renderCatalogo();
  renderTarjeteros();
  renderSelectorMiniaturas();
  renderSelectorMiniaturasTarjeteros();
  // Seleccionar la primera por defecto para agilizar la interacción
  establecerCarteraSeleccionada(CARTERAS[0].id);
});
