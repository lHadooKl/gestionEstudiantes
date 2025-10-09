import { API_ROUTES, estudiantes } from './app.js';

// ==================== VARIABLES ====================
export const estudiantesGlobal = [];

// ==================== FUNCIONES ====================

// Listar estudiantes
export async function listarEstudiantes() {
    try {
        const res = await fetch(API_ROUTES.estudiantes);
        const data = await res.json();

        estudiantes.length = 0;
        estudiantes.push(...data);
        estudiantesGlobal.length = 0;
        estudiantesGlobal.push(...data);

        const tbody = document.querySelector('#tabla-estudiantes tbody');
        tbody.innerHTML = '';

        data.forEach(e => {
            tbody.innerHTML += `
                <tr>
                    <td>${e.id_estudiante}</td>
                    <td>${e.nombre}</td>
                    <td>${e.correo}</td>
                    <td>${e.programa_academico}</td>
                    <td>
                        <button class="btn btn-sm btn-warning" onclick="abrirModalEdicionEstudiante(${e.id_estudiante})">Editar</button>
                        <button class="btn btn-sm btn-danger" onclick="eliminarEstudiante(${e.id_estudiante})">Eliminar</button>
                    </td>
                </tr>`;
        });
    } catch (err) {
        console.error('Error al listar estudiantes:', err);
    }
}

// Crear estudiante
export async function crearEstudiante(est) {
    try {
        const res = await fetch(API_ROUTES.estudiantes, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(est)
        });
        if (!res.ok) throw new Error('Error al crear estudiante');
        listarEstudiantes();
    } catch (err) {
        console.error('Error al crear estudiante:', err);
    }
}

// Eliminar estudiante
export async function eliminarEstudiante(id) {
    if (!confirm('¿Deseas eliminar este estudiante?')) return;
    try {
        const res = await fetch(`${API_ROUTES.estudiantes}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Error al eliminar estudiante');
        await listarEstudiantes();
        alert('Estudiante eliminado correctamente');
    } catch (err) {
        console.error('Error al eliminar estudiante:', err);
    }
}

// Actualizar estudiante
export async function actualizarEstudiante(est) {
    try {
        const res = await fetch(API_ROUTES.estudiantes, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(est)
        });
        if (!res.ok) throw new Error('Error al actualizar estudiante');
        listarEstudiantes();
    } catch (err) {
        console.error('Error al actualizar estudiante:', err);
    }
}

// ==================== MODAL ====================

// Abrir modal con datos del estudiante
window.abrirModalEdicionEstudiante = function (id) {
    const e = estudiantesGlobal.find(est => est.id_estudiante === id);
    if (!e) return;

    document.getElementById('modal-id-estudiante').value = e.id_estudiante;
    document.getElementById('modal-nombre-estudiante').value = e.nombre;
    document.getElementById('modal-correo-estudiante').value = e.correo;
    document.getElementById('modal-programa-estudiante').value = e.programa_academico;

    const modalEl = document.getElementById('modalEditarEstudiante');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
};

// Guardar cambios desde el modal
window.guardarEdicionEstudiante = async function () {
    const id = parseInt(document.getElementById('modal-id-estudiante').value);
    const actualizado = {
        id_estudiante: id,
        nombre: document.getElementById('modal-nombre-estudiante').value,
        correo: document.getElementById('modal-correo-estudiante').value,
        programa_academico: document.getElementById('modal-programa-estudiante').value
    };

    await actualizarEstudiante(actualizado);

    const modalEl = document.getElementById('modalEditarEstudiante');
    bootstrap.Modal.getInstance(modalEl).hide();
};

// ==================== EVENTOS ====================
document.addEventListener('DOMContentLoaded', () => {
    listarEstudiantes();

    const form = document.getElementById('form-estudiante');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const nuevoEstudiante = {
            nombre: document.getElementById('nombre-estudiante').value,
            correo: document.getElementById('correo-estudiante').value,
            programa_academico: document.getElementById('programa-estudiante').value
        };
        crearEstudiante(nuevoEstudiante);
        form.reset();
    });

    const formEditar = document.getElementById('form-editar-estudiante');
    formEditar.addEventListener('submit', e => {
        e.preventDefault();
        guardarEdicionEstudiante();
    });
});

document.addEventListener('DOMContentLoaded', () => {
    listarEstudiantes();

    const form = document.getElementById('form-estudiante');
    form.addEventListener('submit', e => {
        e.preventDefault();

        const nombre = document.getElementById('nombre-estudiante').value.trim();
        const correo = document.getElementById('correo-estudiante').value.trim();
        const programa = document.getElementById('programa-estudiante').value.trim();

        // 🔸 Validación básica
        if (nombre === "" || correo === "" || programa === "") {
            alert("Todos los campos son obligatorios.");
            return;
        }

        if (!/^[a-zA-ZÁÉÍÓÚáéíóúñÑ\s]+$/.test(nombre)) {
            alert("El nombre solo puede contener letras y espacios.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
            alert("El correo electrónico no es válido.");
            return;
        }

        if (programa.length < 3) {
            alert("El programa académico debe tener al menos 3 caracteres.");
            return;
        }

        const nuevoEstudiante = {
            nombre,
            correo,
            programa_academico: programa
        };

        crearEstudiante(nuevoEstudiante);
        form.reset();
    });

    const formEditar = document.getElementById('form-editar-estudiante');
    formEditar.addEventListener('submit', e => {
        e.preventDefault();

        const nombre = document.getElementById('modal-nombre-estudiante').value.trim();
        const correo = document.getElementById('modal-correo-estudiante').value.trim();
        const programa = document.getElementById('modal-programa-estudiante').value.trim();

        // 🔸 Validación básica
        if (nombre === "" || correo === "" || programa === "") {
            alert("Todos los campos son obligatorios.");
            return;
        }

        if (!/^[a-zA-ZÁÉÍÓÚáéíóúñÑ\s]+$/.test(nombre)) {
            alert("El nombre solo puede contener letras y espacios.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
            alert("El correo electrónico no es válido.");
            return;
        }

        if (programa.length < 3) {
            alert("El programa académico debe tener al menos 3 caracteres.");
            return;
        }

        guardarEdicionEstudiante();
    });
});


// ==================== EXPORTAR GLOBALES ====================
window.eliminarEstudiante = eliminarEstudiante;
