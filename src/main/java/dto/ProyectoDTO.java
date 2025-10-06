package dto;

import java.time.LocalDate;

public class ProyectoDTO {
    private int id_proyecto;
    private String nombre;
    private String descripcion;
    private LocalDate fecha_inicio;
    private LocalDate fecha_fin;

    // Info del docente asociado
    private int docenteId;
    private String docenteNombre;

    // Constructor
    public ProyectoDTO() {}

    public ProyectoDTO(int id_proyecto, String nombre, String descripcion, LocalDate fecha_inicio, LocalDate fecha_fin,
                       int docenteId, String docenteNombre) {
        this.id_proyecto = id_proyecto;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.fecha_inicio = fecha_inicio;
        this.fecha_fin = fecha_fin;
        this.docenteId = docenteId;
        this.docenteNombre = docenteNombre;
    }

    // Getters y Setters
    public int getId_proyecto() { return id_proyecto; }
    public void setId_proyecto(int id_proyecto) { this.id_proyecto = id_proyecto; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }

    public LocalDate getFecha_inicio() { return fecha_inicio; }
    public void setFecha_inicio(LocalDate fecha_inicio) { this.fecha_inicio = fecha_inicio; }

    public LocalDate getFecha_fin() { return fecha_fin; }
    public void setFecha_fin(LocalDate fecha_fin) { this.fecha_fin = fecha_fin; }

    public int getDocenteId() { return docenteId; }
    public void setDocenteId(int docenteId) { this.docenteId = docenteId; }

    public String getDocenteNombre() { return docenteNombre; }
    public void setDocenteNombre(String docenteNombre) { this.docenteNombre = docenteNombre; }
}
