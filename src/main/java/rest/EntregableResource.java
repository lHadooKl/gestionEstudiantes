package rest;

import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.inject.Inject;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import service.EntregableService;
import entities.Entregable;
import entities.Actividad;
import entities.Estudiante;
import dto.EntregableDTO;
import java.util.List;

@Path("/entregables")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class EntregableResource {

    @Inject
    private EntregableService service;

    @PersistenceContext(unitName = "estuGestionJpa")
    private EntityManager em;

    // Crear entregable usando DTO
    @POST
    public Response crear(EntregableDTO dto) {
        Entregable e = new Entregable();
        e.setEstado(dto.getEstado());
        e.setFecha_subida(dto.getFecha_subida());

        if(dto.getActividadId() > 0) {
            Actividad a = em.find(Actividad.class, dto.getActividadId());
            e.setActividad(a);
        }
        if(dto.getEstudianteId() > 0) {
            Estudiante s = em.find(Estudiante.class, dto.getEstudianteId());
            e.setEstudiante(s);
        }

        service.crearEntregable(e);

        // Devolver DTO actualizado
        dto.setId_entregable(e.getId_entregable());
        dto.setActividadNombre(e.getActividad() != null ? e.getActividad().getNombre() : null);
        dto.setEstudianteNombre(e.getEstudiante() != null ? e.getEstudiante().getNombre() : null);

        return Response.status(Response.Status.CREATED).entity(dto).build();
    }

    // Listar entregables como DTO
    @GET
    public List<EntregableDTO> listar() {
        return service.listarEntregablesDTO();
    }

    // Actualizar entregable usando DTO
    @PUT
    public Response actualizar(EntregableDTO dto) {
        Entregable e = em.find(Entregable.class, dto.getId_entregable());
        if(e == null) return Response.status(Response.Status.NOT_FOUND).build();

        e.setEstado(dto.getEstado());
        e.setFecha_subida(dto.getFecha_subida());

        if(dto.getActividadId() > 0) {
            e.setActividad(em.find(Actividad.class, dto.getActividadId()));
        } else {
            e.setActividad(null);
        }

        if(dto.getEstudianteId() > 0) {
            e.setEstudiante(em.find(Estudiante.class, dto.getEstudianteId()));
        } else {
            e.setEstudiante(null);
        }

        service.actualizarEntregable(e);

        dto.setActividadNombre(e.getActividad() != null ? e.getActividad().getNombre() : null);
        dto.setEstudianteNombre(e.getEstudiante() != null ? e.getEstudiante().getNombre() : null);

        return Response.ok(dto).build();
    }

    // Eliminar entregable por ID
    @DELETE
    @Path("{id}")
    public Response eliminar(@PathParam("id") int id) {
        service.eliminarEntregable(id);
        return Response.noContent().build();
    }
}
