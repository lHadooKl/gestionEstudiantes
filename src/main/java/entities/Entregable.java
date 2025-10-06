package entities;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "entregables")
public class Entregable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id_entregable;

    @ManyToOne
    @JoinColumn(name = "id_actividad")
    private Actividad actividad;

    @ManyToOne
    @JoinColumn(name = "id_estudiante")
    private Estudiante estudiante;

    private String estado; // pendiente, en progreso, entregado
    private LocalDate fecha_subida;

    // Getters y Setters
    public int getId_entregable() { return id_entregable; }
    public void setId_entregable(int id_entregable) { this.id_entregable = id_entregable; }
    public Actividad getActividad() { return actividad; }
    public void setActividad(Actividad actividad) { this.actividad = actividad; }
    public Estudiante getEstudiante() { return estudiante; }
    public void setEstudiante(Estudiante estudiante) { this.estudiante = estudiante; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
    public LocalDate getFecha_subida() { return fecha_subida; }
    public void setFecha_subida(LocalDate fecha_subida) { this.fecha_subida = fecha_subida; }
}
