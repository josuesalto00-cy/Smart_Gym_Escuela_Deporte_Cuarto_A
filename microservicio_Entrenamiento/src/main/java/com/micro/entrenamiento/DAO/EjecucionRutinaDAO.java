package com.micro.entrenamiento.DAO;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.micro.entrenamiento.Model.EjecucionRutina;

public interface EjecucionRutinaDAO extends JpaRepository<EjecucionRutina, Long> {

    List<EjecucionRutina> findByPerId(Long perId);

    EjecucionRutina findFirstByRutEjeIdOrderByIdDesc(Long rutEjeId);
}
