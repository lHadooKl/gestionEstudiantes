package dto;

import java.time.LocalDate;

public class EntregableDTO {
    
    private int id_entregable;
    private int actividadId;
    private String actividadNombre;
    private int estudianteId;
    private String estudianteNombre;
    private String estado;
    private LocalDate fecha_subida;

    // Getters y Setters
    public int getId_entregable() { return id_entregable; }
    public void setId_entregable(int id_entregable) { this.id_entregable = id_entregable; }

    public int getActividadId() { return actividadId; }
    public void setActividadId(int actividadId) { this.actividadId = actividadId; }

    public String getActividadNombre() { return actividadNombre; }
    public void setActividadNombre(String actividadNombre) { this.actividadNombre = actividadNombre; }

    public int getEstudianteId() { return estudianteId; }
    public void setEstudianteId(int estudianteId) { this.estudianteId = estudianteId; }

    public String getEstudianteNombre() { return estudianteNombre; }
    public void setEstudianteNombre(String estudianteNombre) { this.estudianteNombre = estudianteNombre; }

    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }

    public LocalDate getFecha_subida() { return fecha_subida; }
    public void setFecha_subida(LocalDate fecha_subida) { this.fecha_subida = fecha_subida; }
}
