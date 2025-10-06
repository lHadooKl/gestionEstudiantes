package service;

import dto.EntregableDTO;
import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import entities.Entregable;
import java.util.List;
import java.util.stream.Collectors;

@Stateless
public class EntregableService {

    @PersistenceContext(unitName = "estuGestionJpa")
    private EntityManager em;

    public void crearEntregable(Entregable e) {
        em.persist(e);
    }

    public List<Entregable> listarEntregables() {
        return em.createQuery("SELECT e FROM Entregable e", Entregable.class).getResultList();
    }

    public void actualizarEntregable(Entregable e) {
        em.merge(e);
    }

    public void eliminarEntregable(int id) {
        Entregable e = em.find(Entregable.class, id);
        if(e != null) em.remove(e);
    }
    
    public List<EntregableDTO> listarEntregablesDTO() {
            List<Entregable> lista = em.createQuery("SELECT e FROM Entregable e", Entregable.class).getResultList();
            return lista.stream().map(e -> {
                EntregableDTO dto = new EntregableDTO();
                dto.setId_entregable(e.getId_entregable());
                dto.setEstado(e.getEstado());
                dto.setFecha_subida(e.getFecha_subida());
                if(e.getActividad() != null) {
                    dto.setActividadId(e.getActividad().getId_actividad());
                    dto.setActividadNombre(e.getActividad().getNombre());
                }
                if(e.getEstudiante() != null) {
                    dto.setEstudianteId(e.getEstudiante().getId_estudiante());
                    dto.setEstudianteNombre(e.getEstudiante().getNombre());
                }
                return dto;
            }).collect(Collectors.toList());
        }
}
