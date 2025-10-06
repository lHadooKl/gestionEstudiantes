import { API_ROUTES, estudiantes, actividades, entregables as entregablesGlobal } from './app.js';

// ==================== FUNCIONES ====================

async function cargarListas() {
    if (estudiantes.length === 0) {
        const resEst = await fetch(API_ROUTES.estudiantes);
        if (!resEst.ok) throw new Error('Error al cargar estudiantes');
        estudiantes.push(...await resEst.json());
    }

    if (actividades.length === 0) {
        const resAct = await fetch(API_ROUTES.actividades);
        if (!resAct.ok) throw new Error('Error al cargar actividades');
        actividades.push(...await resAct.json());
    }
}

export async function listarEntregables() {
    try {
        await cargarListas(); 

        const res = await fetch(API_ROUTES.entregables);
        if (!res.ok) throw new Error('Error al cargar entregables');
        const data = await res.json();

        entregablesGlobal.length = 0;
        entregablesGlobal.push(...data);

        const tbody = document.querySelector('#tabla-entregables tbody');
        const selectEstudiante = document.getElementById('estudiante-entregable');
        const selectActividad = document.getElementById('actividad-entregable');

        tbody.innerHTML = '';
        if (selectEstudiante) selectEstudiante.innerHTML = '<option value="">Seleccionar Estudiante</option>';
        if (selectActividad) selectActividad.innerHTML = '<option value="">Seleccionar Actividad</option>';

        data.forEach(e => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${e.id_entregable}</td>
                <td>${e.actividadNombre}</td>
                <td>${e.estudianteNombre}</td>
                <td>${e.estado}</td>
                <td>${e.fecha_subida}</td>
                <td>
                    <button class="btn btn-sm btn-warning btn-editar">Editar</button>
                    <button class="btn btn-sm btn-danger btn-eliminar">Eliminar</button>
                </td>
            `;
            tbody.appendChild(tr);

            tr.querySelector('.btn-eliminar').addEventListener('click', () => eliminarEntregable(e.id_entregable));
            tr.querySelector('.btn-editar').addEventListener('click', () => abrirModalEdicion(e));
        });

        estudiantes.forEach(s => {
            if(selectEstudiante) selectEstudiante.innerHTML += `<option value="${s.id_estudiante}">${s.nombre}</option>`;
        });
        actividades.forEach(a => {
            if(selectActividad) selectActividad.innerHTML += `<option value="${a.id_actividad}">${a.nombre}</option>`;
        });

    } catch (error) {
        console.error(error);
    }
}

export async function crearEntregable(ent) {
    try {
        await fetch(API_ROUTES.entregables, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(ent)
        });
        listarEntregables();
    } catch (error) {
        console.error(error);
    }
}

export async function actualizarEntregable(ent) {
    try {
        await fetch(API_ROUTES.entregables, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(ent)
        });
        listarEntregables();
    } catch (error) {
        console.error(error);
    }
}

export async function eliminarEntregable(id) {
    if(!confirm('¿Deseas eliminar este entregable?')) return;
    try {
        await fetch(`${API_ROUTES.entregables}/${id}`, { method: 'DELETE' });
        listarEntregables();
    } catch (error) {
        console.error(error);
    }
}

// ==================== MODAL ====================
function abrirModalEdicion(entregable) {
    document.getElementById('modal-id-entregable').value = entregable.id_entregable;

    const selectActividad = document.getElementById('modal-actividad-entregable');
    const selectEstudiante = document.getElementById('modal-estudiante-entregable');

    selectActividad.innerHTML = '<option value="">Seleccionar Actividad</option>';
    selectEstudiante.innerHTML = '<option value="">Seleccionar Estudiante</option>';

    actividades.forEach(a => selectActividad.innerHTML += `<option value="${a.id_actividad}">${a.nombre}</option>`);
    estudiantes.forEach(s => selectEstudiante.innerHTML += `<option value="${s.id_estudiante}">${s.nombre}</option>`);

    selectActividad.value = entregable.actividadId;
    selectEstudiante.value = entregable.estudianteId;
    document.getElementById('modal-estado-entregable').value = entregable.estado;
    document.getElementById('modal-fecha-subida').value = entregable.fecha_subida;

    const modalEl = document.getElementById('modalEditarEntregable');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
}

window.guardarEdicionEntregable = async function() {
    const id = parseInt(document.getElementById('modal-id-entregable').value);
    const actualizado = {
        id_entregable: id,
        actividadId: parseInt(document.getElementById('modal-actividad-entregable').value),
        estudianteId: parseInt(document.getElementById('modal-estudiante-entregable').value),
        estado: document.getElementById('modal-estado-entregable').value,
        fecha_subida: document.getElementById('modal-fecha-subida').value
    };
    await actualizarEntregable(actualizado);

    const modalEl = document.getElementById('modalEditarEntregable');
    bootstrap.Modal.getInstance(modalEl).hide();
};

// ==================== EVENTOS ====================
document.addEventListener('DOMContentLoaded', () => {
    listarEntregables();

    const form = document.getElementById('form-entregable');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const ent = {
            actividadId: parseInt(document.getElementById('actividad-entregable').value),
            estudianteId: parseInt(document.getElementById('estudiante-entregable').value),
            estado: document.getElementById('estado-entregable').value,
            fecha_subida: document.getElementById('fecha-subida').value
        };
        crearEntregable(ent);
        form.reset();
    });
});
