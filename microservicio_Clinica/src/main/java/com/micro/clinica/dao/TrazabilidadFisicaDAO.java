package com.micro.clinica.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.micro.clinica.model.TrazabilidadFisica;

@Repository
public interface TrazabilidadFisicaDAO extends JpaRepository<TrazabilidadFisica, Long> {

    List<TrazabilidadFisica> findByTraEstadoBorrarFalse();

    List<TrazabilidadFisica> findByExpIdAndTraEstadoBorrarFalse(Long expId);

}
