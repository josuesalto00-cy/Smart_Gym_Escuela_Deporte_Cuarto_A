package com.smartgym.usuarios.service.impl;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.smartgym.usuarios.entity.Asistencia;
import com.smartgym.usuarios.repository.AsistenciaRepository;
import com.smartgym.usuarios.service.AsistenciaService;

@Service
public class AsistenciaServiceImpl implements AsistenciaService {

    private final AsistenciaRepository asistenciaRepository;

    public AsistenciaServiceImpl(AsistenciaRepository asistenciaRepository) {
        this.asistenciaRepository = asistenciaRepository;
    }

    @Override
    public Asistencia registrarEntrada(Long perId) {

        boolean tieneAsistenciaActiva = asistenciaRepository.findByPerId(perId)
                .stream()
                .anyMatch(asistencia -> Boolean.TRUE.equals(asistencia.getEstado()));

        if (tieneAsistenciaActiva) {
            throw new RuntimeException("La persona ya tiene una asistencia activa.");
        }

        Asistencia asistencia = Asistencia.builder()
                .perId(perId)
                .fecha(LocalDate.now())
                .horaIngreso(LocalTime.now())
                .horaSalida(null)
                .estado(true)
                .build();

        return asistenciaRepository.save(asistencia);
    }

    @Override
    public Asistencia registrarSalida(Long perId) {

        Asistencia asistenciaActiva = asistenciaRepository.findByPerId(perId)
                .stream()
                .filter(asistencia -> Boolean.TRUE.equals(asistencia.getEstado()))
                .findFirst()
                .orElseThrow(() -> new RuntimeException(
                        "La persona no tiene una asistencia activa."));

        asistenciaActiva.setHoraSalida(LocalTime.now());
        asistenciaActiva.setEstado(false);

        return asistenciaRepository.save(asistenciaActiva);
    }

    @Override
    public List<Asistencia> listarPorPersona(Long perId) {
        return asistenciaRepository.findByPerId(perId);
    }

    @Override
    public List<Asistencia> listarActivas() {
        return asistenciaRepository.findAll()
                .stream()
                .filter(asistencia -> Boolean.TRUE.equals(asistencia.getEstado()))
                .toList();
    }
}