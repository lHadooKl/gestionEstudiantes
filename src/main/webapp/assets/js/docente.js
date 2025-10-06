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

// Exponer funciones globales necesarias
window.eliminarDocente = eliminarDocente;
