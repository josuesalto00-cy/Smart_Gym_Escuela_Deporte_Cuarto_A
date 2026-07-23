package com.micro.entrenamiento.DAO;


import org.springframework.data.jpa.repository.JpaRepository;

import com.micro.entrenamiento.Model.Ejercicio;

public interface EjercicioDAO extends JpaRepository<Ejercicio, Long> {

}