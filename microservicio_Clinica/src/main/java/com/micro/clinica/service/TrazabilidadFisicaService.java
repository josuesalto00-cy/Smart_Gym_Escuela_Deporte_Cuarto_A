package com.micro.clinica.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.micro.clinica.dao.ExpedienteDAO;
import com.micro.clinica.dao.TrazabilidadFisicaDAO;
import com.micro.clinica.dto.ProfesionalApiDTO;
import com.micro.clinica.dto.ServiceConsultaProfesional;
import com.micro.clinica.model.Expediente;
import com.micro.clinica.model.TrazabilidadFisica;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
public class TrazabilidadFisicaService {

    @Autowired
    private TrazabilidadFisicaDAO trazabilidadFisicaDAO;

    @Autowired
    private AlertaTempranaService alertaTempranaService;

    @Autowired
    private ExpedienteDAO expedienteDAO;

    @Autowired
    private ExpedienteService expedienteService;

    @Autowired
    private ServiceConsultaProfesional serviceConsultaProfesional;

    // LISTAR
    public List<TrazabilidadFisica> listar() {
        return trazabilidadFisicaDAO.findByTraEstadoBorrarFalse();
    }

    // BUSCAR POR EXPEDIENTE
    public List<TrazabilidadFisica> buscarPorExpediente(Long expId) {
        return trazabilidadFisicaDAO.findByExpIdAndTraEstadoBorrarFalse(expId);
    }

    // BUSCAR POR PERSONA
    public List<TrazabilidadFisica> buscarPorPersona(Long perId) {
        Expediente expediente = expedienteDAO.findByPerIdAndExpEstadoBorrarFalse(perId);
        if (expediente == null) {
            throw new RuntimeException("Expediente no encontrado para la persona con ID " + perId + ".");
        }
        return trazabilidadFisicaDAO.findByExpIdAndTraEstadoBorrarFalse(expediente.getExpId());
    }

    // BUSCAR POR ID
    public TrazabilidadFisica buscarPorId(Long id) {
        return trazabilidadFisicaDAO.findById(id)
                .orElseThrow(() -> new RuntimeException("Trazabilidad no encontrada."));
    }

    // CREAR
    public TrazabilidadFisica crear(TrazabilidadFisica trazabilidad) {

        // RN-CLI-023
        if (!expedienteDAO.existsById(trazabilidad.getExpId())) {
            throw new RuntimeException("El expediente no existe.");
        }

        trazabilidad.setTraFechaMedicion(LocalDateTime.now());

        trazabilidad.setTraEstadoBorrar(false);

        if (trazabilidad.getTraProId() != null) {
            ProfesionalApiDTO prof = serviceConsultaProfesional
                    .obtenerProfesionalPorMedUsuId(String.valueOf(trazabilidad.getTraProId()));
            if (prof == null) {
                throw new RuntimeException(
                        "Error: El profesional con ID " + trazabilidad.getTraProId() + " no existe.");
            }
        }

        // RN-CLI-012
        validarPeso(trazabilidad.getTraPeso());

        // RN-CLI-013
        validarEstatura(trazabilidad.getTraEstatura());

        // RN-CLI-014
        trazabilidad.setTraImc(
                calcularIMC(
                        trazabilidad.getTraPeso(),
                        trazabilidad.getTraEstatura()));

        if (imcFueraDeRango(trazabilidad.getTraImc())) {
            alertaTempranaService.generarAlertaIMC(
                    trazabilidad.getExpId());
        }

        TrazabilidadFisica trazabilidadGuardada = trazabilidadFisicaDAO.save(trazabilidad);

        // RN-CLI-024
        expedienteService.recalcularAptitud(trazabilidad.getExpId());

        return trazabilidadGuardada;
    }

    // ACTUALIZAR
    public TrazabilidadFisica actualizar(TrazabilidadFisica trazabilidad) {

        TrazabilidadFisica existente = trazabilidadFisicaDAO.findById(trazabilidad.getTraId())
                .orElseThrow(() -> new RuntimeException("Trazabilidad no encontrada."));

        if (existente.getTraEstadoBorrar()) {
            throw new RuntimeException("No se puede modificar un registro eliminado.");
        }

        // RN-CLI-012
        validarPeso(trazabilidad.getTraPeso());

        // RN-CLI-013
        validarEstatura(trazabilidad.getTraEstatura());

        existente.setTraPeso(trazabilidad.getTraPeso());
        existente.setTraEstatura(trazabilidad.getTraEstatura());
        existente.setTraPerimetroAbdominal(trazabilidad.getTraPerimetroAbdominal());
        existente.setTraPerimetroCadera(trazabilidad.getTraPerimetroCadera());
        existente.setTraPorcentajeGrasa(trazabilidad.getTraPorcentajeGrasa());
        existente.setTraPorcentajeMusculo(trazabilidad.getTraPorcentajeMusculo());
        existente.setTraPresionSistolica(trazabilidad.getTraPresionSistolica());
        existente.setTraPresionDiastolica(trazabilidad.getTraPresionDiastolica());
        existente.setTraFrecuenciaCardiaca(trazabilidad.getTraFrecuenciaCardiaca());
        existente.setTraSaturacionOxigeno(trazabilidad.getTraSaturacionOxigeno());

        // RN-CLI-014
        existente.setTraImc(
                calcularIMC(
                        existente.getTraPeso(),
                        existente.getTraEstatura()));

        if (imcFueraDeRango(existente.getTraImc())) {
            alertaTempranaService.generarAlertaIMC(
                    existente.getExpId());
        }

        // RN-CLI-024
        expedienteService.recalcularAptitud(existente.getExpId());

        return trazabilidadFisicaDAO.save(existente);
    }

    // ELIMINAR (soft delete)
    public TrazabilidadFisica eliminar(Long id) {

        TrazabilidadFisica trazabilidad = trazabilidadFisicaDAO.findById(id)
                .orElseThrow(() -> new RuntimeException("Trazabilidad no encontrada."));

        trazabilidad.setTraEstadoBorrar(true);

        return trazabilidadFisicaDAO.save(trazabilidad);
    }

    private BigDecimal calcularIMC(BigDecimal peso, BigDecimal estatura) {

        BigDecimal estaturaCuadrado = estatura.multiply(estatura);

        return peso.divide(estaturaCuadrado, 2, RoundingMode.HALF_UP);

    }

    private void validarPeso(BigDecimal peso) {

        if (peso.compareTo(BigDecimal.valueOf(20)) < 0
                || peso.compareTo(BigDecimal.valueOf(350)) > 0) {

            throw new RuntimeException(
                    "El peso debe estar entre 20 y 350 kg.");

        }

    }

    private void validarEstatura(BigDecimal estatura) {

        if (estatura.compareTo(BigDecimal.valueOf(0.50)) < 0
                || estatura.compareTo(BigDecimal.valueOf(2.80)) > 0) {

            throw new RuntimeException(
                    "La estatura debe estar entre 0.50 y 2.80 metros.");

        }

    }

    private boolean imcFueraDeRango(BigDecimal imc) {

        return imc.compareTo(BigDecimal.valueOf(18.5)) < 0
                || imc.compareTo(BigDecimal.valueOf(30)) > 0;

    }

}
