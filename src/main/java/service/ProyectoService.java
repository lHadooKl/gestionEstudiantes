package service;

import dto.ProyectoDTO;
import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import entities.Proyecto;
import java.util.List;
import java.util.stream.Collectors;

@Stateless
public class ProyectoService {

    @PersistenceContext(unitName = "estuGestionJpa")
    private EntityManager em;

    public void crearProyecto(Proyecto p) {
        em.persist(p);
    }

    public List<Proyecto> listarProyectos() {
        return em.createQuery("SELECT p FROM Proyecto p", Proyecto.class).getResultList();
    }
    
    public List<ProyectoDTO> listarProyectosDTO() {
    return listarProyectos().stream()
            .map(p -> new ProyectoDTO(
                    p.getId_proyecto(),
                    p.getNombre(),
                    p.getDescripcion(),
                    p.getFecha_inicio(),
                    p.getFecha_fin(),
                    p.getDocente() != null ? p.getDocente().getId_docente() : 0,
                    p.getDocente() != null ? p.getDocente().getNombre() : ""
            ))
            .collect(Collectors.toList());
    }

    public void actualizarProyecto(Proyecto p) {
        em.merge(p);
    }

    public void eliminarProyecto(int id) {
        Proyecto p = em.find(Proyecto.class, id);
        if (p != null) em.remove(p);
    }
}
