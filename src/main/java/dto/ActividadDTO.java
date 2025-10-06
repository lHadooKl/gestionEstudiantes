package dto;

import java.time.LocalDate;

public class ActividadDTO {
    private int id_actividad;
    private String nombre;
    private String descripcion;
    private LocalDate fecha_entrega;
    private int proyectoId;
    private String proyectoNombre;

    // Getters y setters
    public int getId_actividad() { return id_actividad; }
    public void setId_actividad(int id_actividad) { this.id_actividad = id_actividad; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public LocalDate getFecha_entrega() { return fecha_entrega; }
    public void setFecha_entrega(LocalDate fecha_entrega) { this.fecha_entrega = fecha_entrega; }
    public int getProyectoId() { return proyectoId; }
    public void setProyectoId(int proyectoId) { this.proyectoId = proyectoId; }
    public String getProyectoNombre() { return proyectoNombre; }
    public void setProyectoNombre(String proyectoNombre) { this.proyectoNombre = proyectoNombre; }
}
