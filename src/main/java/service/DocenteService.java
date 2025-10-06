package service;

import dto.DocenteDTO;
import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import entities.Docente;
import java.util.List;
import java.util.stream.Collectors;

@Stateless
public class DocenteService {

    @PersistenceContext(unitName = "estuGestionJpa")
    private EntityManager em;

    public void crearDocente(Docente d) {
        em.persist(d);
    }

    public List<Docente> listarDocentes() {
        return em.createQuery("SELECT d FROM Docente d", Docente.class).getResultList();
    }
    
        // Listar docentes como DTO
    public List<DocenteDTO> listarDocentesDTO() {
        List<Docente> docentes = em.createQuery("SELECT d FROM Docente d", Docente.class).getResultList();

        return docentes.stream()
                .map(d -> new DocenteDTO(
                        d.getId_docente(),
                        d.getNombre(),
                        d.getCorreo(),
                        d.getArea()
                ))
                .collect(Collectors.toList());
    }

    public void actualizarDocente(Docente d) {
        em.merge(d);
    }

    public void eliminarDocente(int id) {
        Docente d = em.find(Docente.class, id);
        if (d != null) em.remove(d);
    }
}
