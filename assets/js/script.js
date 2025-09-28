// Arreglo inicial de tareas
let tareas = [
  { id: 1, descripcion: "Ir al GYM", completado: false },
  { id: 2, descripcion: "Estudiar JavaScript", completado: true },
  { id: 3, descripcion: "Leer Libros", completado: false },
  { id: 4, descripcion: "Estudiar CSS", completado: false },
];

const listaTareas = document.getElementById("tareas");
const totalSpan = document.getElementById("total");
const realizadasSpan = document.getElementById("realizadas");
const inputTarea = document.getElementById("nuevaTarea");
const btnAgregar = document.getElementById("agregarBtn");

// Renderizar las tareas
function renderTareas() {
  listaTareas.innerHTML = "";


  tareas.forEach((tarea) => {
    const li = document.createElement("li");
    li.className = `tarea ${tarea.completado ? "realizada" : ""}`;
    li.innerHTML = `
      <p>${tarea.descripcion}</p>
      <div>
        <button class="btn-completar">✔</button>
        <button class="btn-eliminar">🗑</button>
      </div>
    `;

    // Evento completar
    li.querySelector(".btn-completar").addEventListener("click", () => {
      tarea.completado = !tarea.completado;
      renderTareas();
    });

    // Evento eliminar
    li.querySelector(".btn-eliminar").addEventListener("click", () => {
      tareas = tareas.filter((t) => t.id !== tarea.id);
      renderTareas();
    });

    listaTareas.appendChild(li);
  });

  actualizarResumen();
}

// Agregar nueva tarea
btnAgregar.addEventListener("click", () => {
  const texto = inputTarea.value.trim();
  if (texto !== "") {
    const nuevaTarea = {
      id: Date.now(),
      descripcion: texto,
      completado: false,
    };
    tareas.push(nuevaTarea);
    inputTarea.value = "";
    renderTareas();
  }
});

// Actualizar resumen
function actualizarResumen() {
  totalSpan.textContent = tareas.length;
  realizadasSpan.textContent = tareas.filter((t) => t.completado).length;
}

// Render inicial
renderTareas();
 