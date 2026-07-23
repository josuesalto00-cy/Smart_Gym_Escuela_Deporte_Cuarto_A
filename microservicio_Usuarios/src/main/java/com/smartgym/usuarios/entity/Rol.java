package com.smartgym.usuarios.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "tb_rol")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Rol {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "rol_id")
    private Long id;

    @Column(name = "rol_nombre", nullable = false, unique = true, length = 100)
    private String nombre;

    @Column(name = "rol_estado", nullable = false)
    private Boolean estado;
}