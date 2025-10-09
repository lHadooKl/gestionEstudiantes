import { API_ROUTES, docentes, proyectos as proyectosGlobal } from './app.js';

// ==================== FUNCIONES ====================

// Cargar docentes desde la API y llenar selects
export async function cargarListas() {
    try {
        const res = await fetch(API_ROUTES.docentes);
        const data = await res.json();
        docentes.length = 0;
        docentes.push(...data);

        const select = document.getElementById('docente-proyecto');
        const modalSelect = document.getElementById('modal-docente-proyecto');

        if (select) {
            select.innerHTML = '<option value="">Seleccionar Docente</option>';
            data.forEach(d => select.innerHTML += `<option value="${d.id_docente}">${d.nombre}</option>`);
        }

        if (modalSelect) {
            modalSelect.innerHTML = '<option value="">Seleccionar Docente</option>';
            data.forEach(d => modalSelect.innerHTML += `<option value="${d.id_docente}">${d.nombre}</option>`);
        }
    } catch (err) {
        console.error('Error cargando docentes:', err);
    }
}

// Listar proyectos
export async function listarProyectos() {
    await cargarListas();

    try {
        const res = await fetch(API_ROUTES.proyectos);
        const data = await res.json();
        proyectosGlobal.length = 0;
        proyectosGlobal.push(...data);

        const tbody = document.querySelector('#tabla-proyectos tbody');
        tbody.innerHTML = '';

        data.forEach(p => {
            tbody.innerHTML += `
            <tr>
                <td>${p.id_proyecto}</td>
                <td>${p.nombre}</td>
                <td>${p.descripcion}</td>
                <td>${p.fecha_inicio}</td>
                <td>${p.fecha_fin}</td>
                <td>${p.docenteNombre || ''}</td>
                <td>
                    <button class="btn btn-sm btn-warning" onclick="abrirModalEdicionProyecto(${p.id_proyecto})">Editar</button>
                    <button class="btn btn-sm btn-danger" onclick="eliminarProyecto(${p.id_proyecto})">Eliminar</button>
                </td>
            </tr>`;
        });
    } catch (err) {
        console.error('Error listando proyectos:', err);
    }
}

// Crear proyecto
export async function crearProyecto(proyecto) {
    await fetch(API_ROUTES.proyectos, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(proyecto)
    });
    listarProyectos();
}

// Eliminar proyecto
export async function eliminarProyecto(id) {
    if (!confirm('¿Deseas eliminar esta actividad?')) return;
    try {
        const res = await fetch(`${API_ROUTES.proyectos}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Error al eliminar');
        await listarProyectos();
        alert('Actividad eliminada correctamente');
    } catch (error) {
        console.error('Error al eliminar actividad:', error);
    }
}

// Actualizar proyecto
export async function actualizarProyecto(proyecto) {
    await fetch(API_ROUTES.proyectos, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(proyecto)
    });
    listarProyectos();
}

// ==================== MODAL ====================

window.abrirModalEdicionProyecto = function (id) {
    const p = proyectosGlobal.find(pro => pro.id_proyecto === id);
    if (!p) return;

    document.getElementById('modal-id-proyecto').value = p.id_proyecto;
    document.getElementById('modal-nombre-proyecto').value = p.nombre;
    document.getElementById('modal-descripcion-proyecto').value = p.descripcion;
    document.getElementById('modal-fecha-inicio').value = p.fecha_inicio;
    document.getElementById('modal-fecha-fin').value = p.fecha_fin;
    document.getElementById('modal-docente-proyecto').value = p.docenteId || '';

    const modalEl = document.getElementById('modalEditarProyecto');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
};

window.guardarEdicionProyecto = async function () {
    const actualizado = {
        id_proyecto: parseInt(document.getElementById('modal-id-proyecto').value),
        nombre: document.getElementById('modal-nombre-proyecto').value,
        descripcion: document.getElementById('modal-descripcion-proyecto').value,
        fecha_inicio: document.getElementById('modal-fecha-inicio').value,
        fecha_fin: document.getElementById('modal-fecha-fin').value,
        docente: { id_docente: parseInt(document.getElementById('modal-docente-proyecto').value) }
    };

    await actualizarProyecto(actualizado);
    bootstrap.Modal.getInstance(document.getElementById('modalEditarProyecto')).hide();
};

// ==================== EVENTOS ====================
document.addEventListener('DOMContentLoaded', () => {
    listarProyectos();

    const form = document.getElementById('form-proyecto');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const proyecto = {
            nombre: document.getElementById('nombre-proyecto').value,
            descripcion: document.getElementById('descripcion-proyecto').value,
            fecha_inicio: document.getElementById('fecha-inicio').value,
            fecha_fin: document.getElementById('fecha-fin').value,
            docente: { id_docente: parseInt(document.getElementById('docente-proyecto').value) }
        };
        crearProyecto(proyecto);
        form.reset();
    });
});


document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-proyecto');

  form.addEventListener('submit', e => {
    e.preventDefault();

    const nombre = document.getElementById('nombre-proyecto').value.trim();
    const descripcion = document.getElementById('descripcion-proyecto').value.trim();
    const fechaInicio = document.getElementById('fecha-inicio').value;
    const fechaFin = document.getElementById('fecha-fin').value;
    const docente = document.getElementById('docente-proyecto').value;

    // Validaciones básicas
    if (!nombre || !descripcion || !fechaInicio || !fechaFin || !docente) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    // Validar fechas
    const inicio = new Date(fechaInicio);
    const fin = new Date(fechaFin);

    if (fin < inicio) {
      alert('La fecha de fin no puede ser anterior a la fecha de inicio.');
      return;
    }

    // Validar longitud mínima de texto
    if (nombre.length < 3) {
      alert('El nombre del proyecto debe tener al menos 3 caracteres.');
      return;
    }

    if (descripcion.length < 5) {
      alert('La descripción debe tener al menos 5 caracteres.');
      return;
    }

    // Si todo está bien
    alert('Formulario válido. Proyecto registrado correctamente.');
    form.reset();
  });
});



// Exponer funciones globales necesarias
window.eliminarProyecto = eliminarProyecto;