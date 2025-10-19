class Actividad {
  constructor(id, nombre, descripcion, urlImagen) {
    this.id = id;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.urlImagen = urlImagen;
  }
}

class Repositorio {
  constructor() {
    this.actividades = [];
    this.contador = 1;
  }

  mostrarActividades() {
    return this.actividades;
  }

  crearActividad(nombre, descripcion, urlImagen) {
    const actividad = new Actividad(this.contador, nombre, descripcion, urlImagen);
    this.actividades.push(actividad);
    this.contador++;
  }
}

const repositorio = new Repositorio();
const formulario = document.getElementById("formulario");
const contenedorTarjetas = document.getElementById("tarjetas");

formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  const titulo = document.getElementById("titulo").value.trim();
  const descrip = document.getElementById("descrip").value.trim();
  const url = document.getElementById("url").value.trim();

  if (titulo === "" || descrip === "" || url === "") {
    alert("Falta completar alguno de los datos");
    return;
  }

  repositorio.crearActividad(titulo, descrip, url);
  mostrarTarjetas();

  formulario.reset();
});

function mostrarTarjetas() {
  contenedorTarjetas.innerHTML = "";
  const actividades = repositorio.mostrarActividades();

  actividades.forEach((act) => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta");
    tarjeta.innerHTML = `
      <img src="${act.urlImagen}" alt="${act.nombre}" class="imagen">
      <h3>${act.nombre}</h3>
      <p>${act.descripcion}</p>
    `;
    contenedorTarjetas.appendChild(tarjeta);
  });
}
const slides = document.querySelector('.slides');
const allSlides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let index = 1;
const slideWidth = allSlides[index].clientWidth;

// Posicionar al primer slide real
slides.style.transform = `translateX(-${slideWidth * index}px)`;

// Botón siguiente
nextBtn.addEventListener('click', () => {
  if (index >= allSlides.length - 1) return;
  index++;
  slides.style.transition = 'transform 0.5s ease-in-out';
  slides.style.transform = `translateX(-${slideWidth * index}px)`;
});

// Botón anterior
prevBtn.addEventListener('click', () => {
  if (index <= 0) return;
  index--;
  slides.style.transition = 'transform 0.5s ease-in-out';
  slides.style.transform = `translateX(-${slideWidth * index}px)`;
});

// Detectar transición al clon y resetear sin animación
slides.addEventListener('transitionend', () => {
  if (allSlides[index].id === 'first-clone') {
    slides.style.transition = 'none';
    index = 1;
    slides.style.transform = `translateX(-${slideWidth * index}px)`;
  }
  if (allSlides[index].id === 'last-clone') {
    slides.style.transition = 'none';
    index = allSlides.length - 2;
    slides.style.transform = `translateX(-${slideWidth * index}px)`;
  }
});

