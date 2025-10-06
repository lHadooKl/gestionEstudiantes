package service;

import entities.Actividad;
import dto.ActividadDTO;
import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import java.util.List;
import java.util.stream.Collectors;

@Stateless
public class ActividadService {

    @PersistenceContext(unitName = "estuGestionJpa")
    private EntityManager em;

    public void crearActividad(Actividad a) {
        em.persist(a);
    }

    public void actualizarActividad(Actividad a) {
        em.merge(a);
    }

    public void eliminarActividad(int id) {
        Actividad a = em.find(Actividad.class, id);
        if(a != null) em.remove(a);
    }

    public List<ActividadDTO> listarActividadesDTO() {
        return em.createQuery("SELECT a FROM Actividad a", Actividad.class)
                 .getResultStream()
                 .map(a -> {
                     ActividadDTO dto = new ActividadDTO();
                     dto.setId_actividad(a.getId_actividad());
                     dto.setNombre(a.getNombre());
                     dto.setDescripcion(a.getDescripcion());
                     dto.setFecha_entrega(a.getFecha_entrega());
                     if(a.getProyecto() != null) {
                         dto.setProyectoId(a.getProyecto().getId_proyecto());
                         dto.setProyectoNombre(a.getProyecto().getNombre());
                     }
                     return dto;
                 })
                 .collect(Collectors.toList());
    }
}
