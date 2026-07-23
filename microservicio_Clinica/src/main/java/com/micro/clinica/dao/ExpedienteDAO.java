package com.micro.clinica.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.micro.clinica.model.Expediente;

@Repository
public interface ExpedienteDAO extends JpaRepository<Expediente, Long>{
    boolean existsByPerId(Long perId);
    List<Expediente> findByExpEstadoBorrarFalse();
    Expediente findByPerIdAndExpEstadoBorrarFalse(Long perId);
}
