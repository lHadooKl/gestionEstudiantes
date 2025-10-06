package rest;

import dto.ProyectoDTO;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.inject.Inject;
import service.ProyectoService;
import entities.Proyecto;
import java.util.List;

@Path("/proyectos")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class ProyectoResource {

    @Inject
    private ProyectoService service;

    @POST
    public Response crear(Proyecto p) {
        service.crearProyecto(p);
        return Response.status(Response.Status.CREATED).entity(p).build();
    }

    @GET
    public List<ProyectoDTO> listar() {
        return service.listarProyectosDTO();
    }

    @PUT
    public Response actualizar(Proyecto p) {
        service.actualizarProyecto(p);
        return Response.ok(p).build();
    }

    @DELETE
    @Path("{id}")
    public Response eliminar(@PathParam("id") int id) {
        service.eliminarProyecto(id);
        return Response.noContent().build();
    }
}
