package com.micro.entrenamiento.Model;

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
@Table(name = "Tb_Rutina")
@Getter
@Setter
public class Rutina {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "rutina_seq")
    @SequenceGenerator(
        name = "rutina_seq",
        sequenceName = "rutina_seq",
        allocationSize = 1
    )
    @Column(name = "rut_id")
    private Long id;

    @Column(name = "pla_id", nullable = false)
    private Long plaId;

    @Column(name = "rut_nombre", nullable = false, length = 100)
    private String nombre;

    @Column(name = "rut_dia_semana", nullable = false, length = 20)
    private String diaSemana;

    @Column(name = "rut_grupo_muscular", nullable = false, length = 50)
    private String grupoMuscular;

    @Column(name = "rut_observacion")
    private String observacion;
}
