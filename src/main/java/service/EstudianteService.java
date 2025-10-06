package service;

import dto.EstudianteDTO;
import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import entities.Estudiante;
import java.util.List;
import java.util.stream.Collectors;

@Stateless
public class EstudianteService {
    
    @PersistenceContext(unitName = "estuGestionJpa")
    private EntityManager em;

    public void crearEstudiante(Estudiante e) { 
        em.persist(e); 
    }
    
    public Estudiante obtenerEstudiante(int id) { 
        return em.find(Estudiante.class, id); 
    }
    
    public List<Estudiante> listarEstudiantes() { 
        return em.createQuery("SELECT e FROM Estudiante e", Estudiante.class).getResultList(); 
    }
    
    public List<EstudianteDTO> listarEstudiantesDTO() {
        List<Estudiante> estudiantes = em.createQuery("SELECT e FROM Estudiante e", Estudiante.class).getResultList();

        return estudiantes.stream()
                .map(e -> new EstudianteDTO(
                        e.getId_estudiante(),
                        e.getNombre(),
                        e.getCorreo(),
                        e.getPrograma_academico()
                ))
                .collect(Collectors.toList());
    }
    
    public void actualizarEstudiante(Estudiante e) {
        em.merge(e); 
    }
    
    public void eliminarEstudiante(int id) {
        Estudiante e = em.find(Estudiante.class, id);
        if (e != null) em.remove(e);
    }
}
