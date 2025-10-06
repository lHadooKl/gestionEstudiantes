package rest;

import dto.EstudianteDTO;
import entities.Estudiante;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import service.EstudianteService;

import java.util.List;

@Path("/estudiantes")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class EstudianteResource {

    @Inject
    private EstudianteService service;

    @GET
    public List<EstudianteDTO> listar() {
        return service.listarEstudiantesDTO();
    }

    @POST
    public Response crear(Estudiante e) {
        service.crearEstudiante(e);
        return Response.status(Response.Status.CREATED).entity(e).build();
    }

    @PUT
    public Response actualizar(Estudiante e) {
        service.actualizarEstudiante(e);
        return Response.ok(e).build();
    }

    @DELETE
    @Path("{id}")
    public Response eliminar(@PathParam("id") int id) {
        service.eliminarEstudiante(id);
        return Response.noContent().build();
    }
}
