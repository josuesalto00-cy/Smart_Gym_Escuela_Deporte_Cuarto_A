package com.micro.entrenamiento.DAO;

import org.springframework.data.jpa.repository.JpaRepository;

import com.micro.entrenamiento.DTO.EjerciciosAEvitar;

public interface EjerciciosAEvitarDAO extends JpaRepository<EjerciciosAEvitar, Long> {
}
