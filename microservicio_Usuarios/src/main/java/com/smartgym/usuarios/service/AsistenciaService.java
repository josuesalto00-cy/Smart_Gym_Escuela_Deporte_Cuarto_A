package com.smartgym.usuarios.service;

import java.util.List;

import com.smartgym.usuarios.entity.Asistencia;

public interface AsistenciaService {

    Asistencia registrarEntrada(Long perId);

    Asistencia registrarSalida(Long perId);

    List<Asistencia> listarPorPersona(Long perId);

    List<Asistencia> listarActivas();
}