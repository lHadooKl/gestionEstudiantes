// configu de mi API base
const API_BASE = 'http://localhost:8080/sistemaGestionEstudiantes/api';

//  RUTAS 
export const API_ROUTES = {
    estudiantes: `${API_BASE}/estudiantes`,
    docentes: `${API_BASE}/docentes`,
    proyectos: `${API_BASE}/proyectos`,
    actividades: `${API_BASE}/actividades`,
    entregables: `${API_BASE}/entregables`
};

//  VARIABLES GLOBALES 
export let estudiantes = [];
export let docentes = [];
export let proyectos = [];
export let actividades = [];
export let entregables = [];