package com.smartgym.usuarios.entity;

import java.time.LocalDateTime;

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
@Table(name = "tb_usuario")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "usu_id")
    private Long id;

   
    @Column(name = "usu_correo", nullable = false, unique = true, length = 120)
    private String correo;

    @Column(name = "usu_nick_name", nullable = false, unique = true, length = 50)
    private String nickName;

    @Column(name = "usu_contrasena", nullable = false, length = 255)
    private String contrasena;

    @Column(name = "usu_estado", nullable = false)
    private Boolean estado;
    
    @Column(name = "usu_imagen", length = 500)
    private String imagen;

    @Column(name = "usu_intentos_fallidos")
    private Integer intentosFallidos;

    @Column(name = "usu_fecha_creacion")
    private LocalDateTime fechaCreacion;

    @Column(name = "usu_fecha_actualizacion")
    private LocalDateTime fechaActualizacion;

    


}
