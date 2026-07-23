package com.micro.entrenamiento.Model;

import java.math.BigDecimal;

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
@Table(name = "Tb_Rutina_Ejercicio")
@Getter
@Setter
public class RutinaEjercicio {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "rutina_ejercicio_seq")
    @SequenceGenerator(
        name = "rutina_ejercicio_seq",
        sequenceName = "rutina_ejercicio_seq",
        allocationSize = 1
    )
    @Column(name = "rut_eje_id")
    private Long id;

    @Column(name = "rut_id", nullable = false)
    private Long rutId;

    @Column(name = "eje_id", nullable = false)
    private Long ejeId;

    @Column(name = "rut_eje_series")
    private Integer series;

    @Column(name = "rut_eje_repeticiones")
    private Integer repeticiones;

    @Column(name = "rut_eje_peso", precision = 6, scale = 2)
    private BigDecimal peso;

    @Column(name = "rut_eje_descanso_seg")
    private Integer descansoSeg;

    @Column(name = "rut_eje_tiempo_min")
    private Integer tiempoMin;

    @Column(name = "rut_eje_orden", nullable = false)
    private Integer orden;

    @Column(name = "rut_eje_observacion")
    private String observacion;
}
