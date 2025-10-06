package entities;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "estudiantes")
public class Estudiante {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id_estudiante;

    private String nombre;
    private String correo;
    private String programa_academico;

    @OneToMany(mappedBy = "estudiante", cascade = CascadeType.ALL)
    private List<Entregable> entregables;

    // Getters y Setters
    public int getId_estudiante() { return id_estudiante; }
    public void setId_estudiante(int id_estudiante) { this.id_estudiante = id_estudiante; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getCorreo() { return correo; }
    public void setCorreo(String correo) { this.correo = correo; }
    public String getPrograma_academico() { return programa_academico; }
    public void setPrograma_academico(String programa_academico) { this.programa_academico = programa_academico; }
    public List<Entregable> getEntregables() { return entregables; }
    public void setEntregables(List<Entregable> entregables) { this.entregables = entregables; }
}
