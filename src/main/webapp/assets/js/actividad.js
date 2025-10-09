import { API_ROUTES, proyectos } from './app.js';

// ==================== VARIABLES ====================
export const actividadesGlobal = [];

// ==================== FUNCIONES ====================
export async function cargarListas() {
    try {
        const res = await fetch(API_ROUTES.proyectos);
        const data = await res.json();
        proyectos.length = 0;
        proyectos.push(...data);

        // Llenar select de creación
        const select = document.getElementById('proyecto-actividad');
        if (select) {
            select.innerHTML = '<option value="">Seleccionar Proyecto</option>';
            proyectos.forEach(p => select.innerHTML += `<option value="${p.id_proyecto}">${p.nombre}</option>`);
        }

        // Llenar select del modal
        const modalSelect = document.getElementById('modal-proyecto-actividad');
        if (modalSelect) {
            modalSelect.innerHTML = '<option value="">Seleccionar Proyecto</option>';
            proyectos.forEach(p => modalSelect.innerHTML += `<option value="${p.id_proyecto}">${p.nombre}</option>`);
        }
    } catch (err) {
        console.error('Error al cargar proyectos:', err);
    }
}

export async function listarActividades() {
    await cargarListas();

    try {
        const res = await fetch(API_ROUTES.actividades);
        const data = await res.json();

        actividadesGlobal.length = 0;
        actividadesGlobal.push(...data);

        const tbody = document.querySelector('#tabla-actividades tbody');
        tbody.innerHTML = '';

        data.forEach(a => {
            tbody.innerHTML += `
                <tr>
                    <td>${a.id_actividad}</td>
                    <td>${a.nombre}</td>
                    <td>${a.descripcion}</td>
                    <td>${a.fecha_entrega}</td>
                    <td>${a.proyectoNombre || ''}</td>
                    <td>
                        <button class="btn btn-sm btn-warning" onclick="abrirModalEdicionActividad(${a.id_actividad})">Editar</button>
                        <button class="btn btn-sm btn-danger" onclick="eliminarActividad(${a.id_actividad})">Eliminar</button>
                    </td>
                </tr>`;
        });

    } catch (err) {
        console.error('Error al listar actividades:', err);
    }
}

export async function crearActividad(act) {
    try {
        const res = await fetch(API_ROUTES.actividades, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(act)
        });
        if (!res.ok) throw new Error('Error al crear actividad');
        listarActividades();
    } catch (error) {
        console.error('Error al crear actividad:', error);
    }
}

export async function eliminarActividad(id) {
    if (!confirm('¿Deseas eliminar esta actividad?')) return;
    try {
        const res = await fetch(`${API_ROUTES.actividades}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Error al eliminar');
        await listarActividades();
        alert('Actividad eliminada correctamente');
    } catch (error) {
        console.error('Error al eliminar actividad:', error);
    }
}

export async function actualizarActividad(act) {
    try {
        const res = await fetch(API_ROUTES.actividades, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(act)
        });
        if (!res.ok) throw new Error('Error al actualizar actividad');
        listarActividades();
    } catch (error) {
        console.error('Error al actualizar actividad:', error);
    }
}

// ==================== MODAL ====================
window.abrirModalEdicionActividad = function (id) {
    const a = actividadesGlobal.find(act => act.id_actividad === id);
    if (!a) return;

    document.getElementById('modal-id-actividad').value = a.id_actividad;
    document.getElementById('modal-nombre-actividad').value = a.nombre;
    document.getElementById('modal-descripcion-actividad').value = a.descripcion;
    document.getElementById('modal-fecha-entrega').value = a.fecha_entrega;
    document.getElementById('modal-proyecto-actividad').value = a.proyectoId || '';

    const modalEl = document.getElementById('modalEditarActividad');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
};

window.guardarEdicionActividad = async function () {
    const id = parseInt(document.getElementById('modal-id-actividad').value);
    const actualizado = {
        id_actividad: id,
        nombre: document.getElementById('modal-nombre-actividad').value,
        descripcion: document.getElementById('modal-descripcion-actividad').value,
        fecha_entrega: document.getElementById('modal-fecha-entrega').value,
        proyecto: { id_proyecto: parseInt(document.getElementById('modal-proyecto-actividad').value) }
    };

    await actualizarActividad(actualizado);

    const modalEl = document.getElementById('modalEditarActividad');
    bootstrap.Modal.getInstance(modalEl).hide();
};

// ==================== EVENTOS ====================
document.addEventListener('DOMContentLoaded', () => {
    listarActividades();

    const form = document.getElementById('form-actividad');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const act = {
            nombre: document.getElementById('nombre-actividad').value,
            descripcion: document.getElementById('descripcion-actividad').value,
            fecha_entrega: document.getElementById('fecha-entrega').value,
            proyecto: { id_proyecto: parseInt(document.getElementById('proyecto-actividad').value) }
        };
        crearActividad(act);
        form.reset();
    });
});


// ==================== VALIDACIÓN DE FORMULARIO ====================

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-actividad");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); 
    if (validarFormulario()) {
      console.log("Formulario válido. Procesando...");
      form.submit();
    }
  });
});

function validarFormulario() {
  const nombre = document.getElementById("nombre-actividad");
  const descripcion = document.getElementById("descripcion-actividad");
  const fecha = document.getElementById("fecha-entrega");
  const proyecto = document.getElementById("proyecto-actividad");

  let errores = [];

  if (nombre.value.trim() === "") {
    errores.push("El nombre de la actividad es obligatorio.");
    marcarInvalido(nombre);
  } else if (nombre.value.trim().length < 3) {
    errores.push("El nombre debe tener al menos 3 caracteres.");
    marcarInvalido(nombre);
  } else {
    limpiarCampo(nombre);
  }

  if (descripcion.value.trim() === "") {
    errores.push("La descripción es obligatoria.");
    marcarInvalido(descripcion);
  } else if (descripcion.value.trim().length < 5) {
    errores.push("La descripción debe tener al menos 5 caracteres.");
    marcarInvalido(descripcion);
  } else {
    limpiarCampo(descripcion);
  }

  if (fecha.value === "") {
    errores.push("Debe seleccionar una fecha de entrega.");
    marcarInvalido(fecha);
  } else {
    const fechaSeleccionada = new Date(fecha.value);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (fechaSeleccionada < hoy) {
      errores.push("La fecha de entrega no puede ser anterior al día actual.");
      marcarInvalido(fecha);
    } else {
      limpiarCampo(fecha);
    }
  }

  if (proyecto.value === "") {
    errores.push("Debe seleccionar un proyecto asociado.");
    marcarInvalido(proyecto);
  } else {
    limpiarCampo(proyecto);
  }

  if (errores.length > 0) {
    mostrarAlertas(errores);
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

function mostrarAlertas(errores) {
  limpiarAlertas();

  const div = document.createElement("div");
  div.className = "alert alert-danger mt-3";
  div.innerHTML = `<ul>${errores.map(e => `<li>${e}</li>`).join("")}</ul>`;

  const form = document.getElementById("form-actividad");
  form.appendChild(div);
}

function limpiarAlertas() {
  document.querySelectorAll(".alert").forEach(a => a.remove());
}



window.eliminarActividad = eliminarActividad;
