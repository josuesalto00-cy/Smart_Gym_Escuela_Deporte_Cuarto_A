package com.micro.clinica.dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.micro.clinica.model.HistorialDeportivo;
import com.micro.clinica.model.enums.HistorialEstado;

public interface HistorialDeportivoDAO extends JpaRepository<HistorialDeportivo, Long> {

    List<HistorialDeportivo> findByHisEstadoBorrarFalse();

    List<HistorialDeportivo> findByExpIdAndHisEstadoBorrarFalse(Long expId);

    boolean existsByExpIdAndHisEstadoAndHisEstadoBorrarFalse(
            Long expId,
            HistorialEstado hisEstado);

}
