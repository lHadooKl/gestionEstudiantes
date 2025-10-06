package rest;

import dto.ActividadDTO;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.inject.Inject;
import entities.Actividad;
import java.util.List;
import service.ActividadService;

@Path("/actividades")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class ActividadResource {

    @Inject
    private ActividadService service;

    @POST
    public Response crear(Actividad a) {
        service.crearActividad(a);
        return Response.status(Response.Status.CREATED).entity(a).build();
    }

    @GET
    public List<ActividadDTO> listar() {
        return service.listarActividadesDTO();
    }

    @PUT
    public Response actualizar(Actividad a) {
        service.actualizarActividad(a);
        return Response.ok(a).build();
    }

    @DELETE
    @Path("{id}")
    public Response eliminar(@PathParam("id") int id) {
        service.eliminarActividad(id);
        return Response.noContent().build();
    }
}