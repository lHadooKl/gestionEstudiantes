import { API_ROUTES, docentes as docentesGlobal } from './app.js';

// ==================== FUNCIONES ====================

// Listar docentes
export async function listarDocentes() {
    try {
        const res = await fetch(API_ROUTES.docentes);
        if (!res.ok) throw new Error('Error al obtener docentes');
        const data = await res.json();

        docentesGlobal.length = 0;
        docentesGlobal.push(...data);

        const tbody = document.querySelector('#tabla-docentes tbody');
        tbody.innerHTML = '';

        data.forEach(d => {
            tbody.innerHTML += `
                <tr>
                    <td>${d.id_docente}</td>
                    <td>${d.nombre}</td>
                    <td>${d.correo}</td>
                    <td>${d.area}</td>
                    <td>
                        <button class="btn btn-sm btn-warning" onclick="abrirModalEdicionDocente(${d.id_docente})">Editar</button>
                        <button class="btn btn-sm btn-danger" onclick="eliminarDocente(${d.id_docente})">Eliminar</button>
                    </td>
                </tr>`;
        });
    } catch (err) {
        console.error('Error al listar docentes:', err);
    }
}

// Crear docente
export async function crearDocente(doc) {
    try {
        const res = await fetch(API_ROUTES.docentes, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(doc)
        });
        if (!res.ok) throw new Error('Error al crear docente');
        listarDocentes();
    } catch (error) {
        console.error('Error al crear docente:', error);
    }
}

// Eliminar docente
export async function eliminarDocente(id) {
    if (!confirm('¿Deseas eliminar este docente?')) return;

    try {
        const res = await fetch(`${API_ROUTES.docentes}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Error al eliminar docente');
        await listarDocentes();
        alert('Docente eliminado correctamente');
    } catch (error) {
        console.error('Error al eliminar docente:', error);
    }
}

// Actualizar docente
export async function actualizarDocente(doc) {
    try {
        const res = await fetch(API_ROUTES.docentes, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(doc)
        });
        if (!res.ok) throw new Error('Error al actualizar docente');
        listarDocentes();
    } catch (error) {
        console.error('Error al actualizar docente:', error);
    }
}

// ==================== MODAL ====================
window.abrirModalEdicionDocente = function (id) {
    const d = docentesGlobal.find(doc => doc.id_docente === id);
    if (!d) return;

    document.getElementById('modal-id-docente').value = d.id_docente;
    document.getElementById('modal-nombre-docente').value = d.nombre;
    document.getElementById('modal-correo-docente').value = d.correo;
    document.getElementById('modal-area-docente').value = d.area;

    const modalEl = document.getElementById('modalEditarDocente');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
};

window.guardarEdicionDocente = async function () {
    const id = parseInt(document.getElementById('modal-id-docente').value);
    const actualizado = {
        id_docente: id,
        nombre: document.getElementById('modal-nombre-docente').value,
        correo: document.getElementById('modal-correo-docente').value,
        area: document.getElementById('modal-area-docente').value
    };

    await actualizarDocente(actualizado);

    const modalEl = document.getElementById('modalEditarDocente');
    bootstrap.Modal.getInstance(modalEl).hide();
};

// ==================== EVENTOS ====================
document.addEventListener('DOMContentLoaded', () => {
    listarDocentes();

    const form = document.getElementById('form-docente');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const doc = {
            nombre: document.getElementById('nombre-docente').value,
            correo: document.getElementById('correo-docente').value,
            area: document.getElementById('area-docente').value
        };
        crearDocente(doc);
        form.reset();
    });
});

// ==================== VALIDACIÓN DE DOCENTES ====================

document.addEventListener("DOMContentLoaded", () => {
  const formDocente = document.getElementById("form-docente");

  // Validar formulario principal
  formDocente.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validarFormularioDocente()) {
      console.log("Formulario docente válido. Procesando...");
      formDocente.submit();
    }
  });
});


function validarFormularioDocente() {
  const nombre = document.getElementById("nombre-docente");
  const correo = document.getElementById("correo-docente");
  const area = document.getElementById("area-docente");

  let errores = [];

  // --- Nombre ---
  if (nombre.value.trim() === "") {
    errores.push("El nombre del docente es obligatorio.");
    marcarInvalido(nombre);
  } else if (nombre.value.trim().length < 3) {
    errores.push("El nombre debe tener al menos 3 caracteres.");
    marcarInvalido(nombre);
  } else {
    limpiarCampo(nombre);
  }

  // --- Correo ---
  if (correo.value.trim() === "") {
    errores.push("El correo del docente es obligatorio.");
    marcarInvalido(correo);
  } else if (!validarCorreo(correo.value.trim())) {
    errores.push("Debe ingresar un correo electrónico válido.");
    marcarInvalido(correo);
  } else {
    limpiarCampo(correo);
  }

  // --- Área ---
  if (area.value.trim() === "") {
    errores.push("El área del docente es obligatoria.");
    marcarInvalido(area);
  } else if (area.value.trim().length < 3) {
    errores.push("El área debe tener al menos 3 caracteres.");
    marcarInvalido(area);
  } else {
    limpiarCampo(area);
  }

  // Mostrar errores
  if (errores.length > 0) {
    mostrarAlertas(errores, "form-docente");
    return false;
  }

  limpiarAlertas();
  return true;
}

function validarModalDocente() {
  const nombre = document.getElementById("modal-nombre-docente");
  const correo = document.getElementById("modal-correo-docente");
  const area = document.getElementById("modal-area-docente");

  let errores = [];

  // --- Nombre ---
  if (nombre.value.trim() === "") {
    errores.push("El nombre del docente es obligatorio.");
    marcarInvalido(nombre);
  } else if (nombre.value.trim().length < 3) {
    errores.push("El nombre debe tener al menos 3 caracteres.");
    marcarInvalido(nombre);
  } else {
    limpiarCampo(nombre);
  }

  // --- Correo ---
  if (correo.value.trim() === "") {
    errores.push("El correo del docente es obligatorio.");
    marcarInvalido(correo);
  } else if (!validarCorreo(correo.value.trim())) {
    errores.push("Debe ingresar un correo electrónico válido.");
    marcarInvalido(correo);
  } else {
    limpiarCampo(correo);
  }

  // --- Área ---
  if (area.value.trim() === "") {
    errores.push("El área del docente es obligatoria.");
    marcarInvalido(area);
  } else if (area.value.trim().length < 3) {
    errores.push("El área debe tener al menos 3 caracteres.");
    marcarInvalido(area);
  } else {
    limpiarCampo(area);
  }

  // Mostrar errores
  if (errores.length > 0) {
    mostrarAlertas(errores, "modalEditarDocente");
    return false;
  }

  limpiarAlertas();
  return true;
}

// ==================== FUNCIONES AUXILIARES ====================

function marcarInvalido(campo) {
  campo.classList.add("is-invalid");
}

function limpiarCampo(campo) {
  campo.classList.remove("is-invalid");
}

function validarCorreo(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function mostrarAlertas(errores, idContenedor) {
  limpiarAlertas();

  const div = document.createElement("div");
  div.className = "alert alert-danger mt-3";
  div.innerHTML = `<ul>${errores.map(e => `<li>${e}</li>`).join("")}</ul>`;

  const contenedor = document.getElementById(idContenedor);
  contenedor.appendChild(div);
}

function limpiarAlertas() {
  document.querySelectorAll(".alert").forEach(a => a.remove());
}



window.eliminarDocente = eliminarDocente;
