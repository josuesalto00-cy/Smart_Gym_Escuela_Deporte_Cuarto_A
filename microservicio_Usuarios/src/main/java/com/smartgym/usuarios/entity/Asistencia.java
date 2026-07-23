package com.smartgym.usuarios.entity;

import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "tb_asistencia")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Asistencia {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "asi_id")
    private Long id;

    @Column(name = "per_id", nullable = false)
    private Long perId;

    @Column(name = "asi_fecha", nullable = false)
    private LocalDate fecha;

    @Column(name = "asi_hora_ingreso", nullable = false)
    private LocalTime horaIngreso;

    @Column(name = "asi_hora_salida")
    private LocalTime horaSalida;

    @Column(name = "asi_estado", nullable = false)
    private Boolean estado;
}