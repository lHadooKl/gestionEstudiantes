package dto;

public class EstudianteDTO {
    private int id_estudiante;
    private String nombre;
    private String correo;
    private String programa_academico;

    // Constructores
    public EstudianteDTO() {}

    public EstudianteDTO(int id_estudiante, String nombre, String correo, String programa_academico) {
        this.id_estudiante = id_estudiante;
        this.nombre = nombre;
        this.correo = correo;
        this.programa_academico = programa_academico;
    }

    // Getters y Setters
    public int getId_estudiante() { return id_estudiante; }
    public void setId_estudiante(int id_estudiante) { this.id_estudiante = id_estudiante; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getCorreo() { return correo; }
    public void setCorreo(String correo) { this.correo = correo; }
    public String getPrograma_academico() { return programa_academico; }
    public void setPrograma_academico(String programa_academico) { this.programa_academico = programa_academico; }
}
