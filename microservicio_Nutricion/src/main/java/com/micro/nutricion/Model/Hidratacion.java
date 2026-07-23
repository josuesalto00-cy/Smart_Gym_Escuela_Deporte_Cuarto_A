package com.micro.nutricion.Model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "Tb_Hidratacion", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"per_id", "hid_fecha"})
})
@Getter
@Setter
public class Hidratacion {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "hidratacion_seq")
    @SequenceGenerator(name = "hidratacion_seq", sequenceName = "hidratacion_seq", allocationSize = 1)
    @Column(name = "hid_id")
    private Long id;

    @Column(name = "per_id", nullable = false)
    private Long personaId;

    @Column(name = "hid_botellas_dia", nullable = false)
    private Integer botellasDia;

    @Column(name = "hid_fecha", nullable = false)
    private LocalDate fecha;

    @Column(name = "hid_fecha_creacion", nullable = false, updatable = false)
    private LocalDateTime fechaCreacion;

    @Column(name = "hid_fecha_actualizacion", nullable = false)
    private LocalDateTime fechaActualizacion;

    @PrePersist
    public void prePersist() {
        LocalDateTime now = LocalDateTime.now();
        this.fechaCreacion = now;
        this.fechaActualizacion = now;
    }

    @PreUpdate
    public void preUpdate() {
        this.fechaActualizacion = LocalDateTime.now();
    }
}
