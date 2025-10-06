package dto;

public class DocenteDTO {
    private int id_docente;
    private String nombre;
    private String correo;
    private String area;

    // Constructor
    public DocenteDTO() {}

    public DocenteDTO(int id_docente, String nombre, String correo, String area) {
        this.id_docente = id_docente;
        this.nombre = nombre;
        this.correo = correo;
        this.area = area;
    }

    // Getters y Setters
    public int getId_docente() { return id_docente; }
    public void setId_docente(int id_docente) { this.id_docente = id_docente; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getCorreo() { return correo; }
    public void setCorreo(String correo) { this.correo = correo; }

    public String getArea() { return area; }
    public void setArea(String area) { this.area = area; }
}
