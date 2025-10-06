package rest;

import dto.DocenteDTO;
import entities.Docente;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import service.DocenteService;

import java.util.List;

@Path("/docentes")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class DocenteResource {

    @Inject
    private DocenteService service;

    @GET
    public List<DocenteDTO> listar() {
        return service.listarDocentesDTO();
    }

    @POST
    public Response crear(Docente d) {
        service.crearDocente(d);
        return Response.status(Response.Status.CREATED).entity(d).build();
    }

    @PUT
    public Response actualizar(Docente d) {
        service.actualizarDocente(d);
        return Response.ok(d).build();
    }

    @DELETE
    @Path("{id}")
    public Response eliminar(@PathParam("id") int id) {
        service.eliminarDocente(id);
        return Response.noContent().build();
    }
}
