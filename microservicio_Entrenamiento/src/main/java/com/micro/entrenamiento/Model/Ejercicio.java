package com.micro.entrenamiento.Model;

import com.micro.entrenamiento.Model.Enum.TipoEjercicio;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "Tb_Ejercicios")
@Getter
@Setter
public class Ejercicio {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "ejercicio_seq")
    @SequenceGenerator(
    name = "ejercicio_seq",
    sequenceName = "ejercicio_seq",
    allocationSize = 1
    )
    @Column(name = "eje_id")
    private Long id;

    @Column(name = "eje_nombre", nullable = false)
    private String nombre;

    @Column(name = "eje_descripcion")
    private String descripcion;

    @Column(name = "eje_grupo_muscular", nullable = false)
    private String grupoMuscular;

    @Enumerated(EnumType.STRING)
    @Column(name = "eje_tipo", nullable = false)
    private TipoEjercicio tipo;

    @Column(name = "eje_equipo")
    private String equipo;

    @Column(name = "eje_imagen")
    private String imagen;
}