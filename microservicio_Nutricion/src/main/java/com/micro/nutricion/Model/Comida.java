package com.micro.nutricion.Model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "Tb_Comida")
@Getter
@Setter
public class Comida {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "comida_seq")
    @SequenceGenerator(name = "comida_seq", sequenceName = "comida_seq", allocationSize = 1)
    @Column(name = "com_id")
    private Long id;

    @Column(name = "com_nombre", nullable = false, unique = true, length = 150)
    private String nombre;

    @Column(name = "com_descripcion", length = 500)
    private String descripcion;

    @Column(name = "com_imagen", length = 300)
    private String imagen;

    @Column(name = "com_calorias", nullable = false, precision = 7, scale = 2)
    private java.math.BigDecimal calorias;

    @Column(name = "com_proteinas", nullable = false, precision = 6, scale = 2)
    private java.math.BigDecimal proteinas;

    @Column(name = "com_carbohidratos", nullable = false, precision = 6, scale = 2)
    private java.math.BigDecimal carbohidratos;

    @Column(name = "com_grasas", nullable = false, precision = 6, scale = 2)
    private java.math.BigDecimal grasas;
}
