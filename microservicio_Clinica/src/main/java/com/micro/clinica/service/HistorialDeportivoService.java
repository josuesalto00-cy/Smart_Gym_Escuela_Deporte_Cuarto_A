package com.micro.clinica.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.micro.clinica.dao.HistorialDeportivoDAO;
import com.micro.clinica.dao.ExpedienteDAO;
import com.micro.clinica.dto.ProfesionalApiDTO;
import com.micro.clinica.dto.ServiceConsultaProfesional;
import com.micro.clinica.model.Expediente;
import com.micro.clinica.model.HistorialDeportivo;

@Service
public class HistorialDeportivoService {

    @Autowired
    private HistorialDeportivoDAO historialDeportivoDAO;

    @Autowired
    private ExpedienteDAO expedienteDAO;

    @Autowired
    private ExpedienteService expedienteService;

    @Autowired
    private ServiceConsultaProfesional serviceConsultaProfesional;

    // LISTAR
    public List<HistorialDeportivo> listar() {
        return historialDeportivoDAO.findByHisEstadoBorrarFalse();
    }

    // BUSCAR POR EXPEDIENTE
    public List<HistorialDeportivo> buscarPorExpediente(Long expId) {
        return historialDeportivoDAO.findByExpIdAndHisEstadoBorrarFalse(expId);
    }

    // BUSCAR POR PERSONA
    public List<HistorialDeportivo> buscarPorPersona(Long perId) {
        Expediente expediente = expedienteDAO.findByPerIdAndExpEstadoBorrarFalse(perId);
        if (expediente == null) {
            throw new RuntimeException("Expediente no encontrado para la persona con ID " + perId + ".");
        }
        return historialDeportivoDAO.findByExpIdAndHisEstadoBorrarFalse(expediente.getExpId());
    }

    // BUSCAR POR ID
    public HistorialDeportivo buscarPorId(Long id) {
        return historialDeportivoDAO.findById(id)
                .orElseThrow(() -> new RuntimeException("Historial no encontrado."));
    }

    // CREAR
    public HistorialDeportivo crear(HistorialDeportivo historial) {

        historial.setHisFechaRegistro(LocalDate.now());

        historial.setHisEstadoBorrar(false);

        if (historial.getHisRegistradoPor() != null) {
            ProfesionalApiDTO prof = serviceConsultaProfesional
                    .obtenerProfesionalPorMedUsuId(String.valueOf(historial.getHisRegistradoPor()));
            if (prof == null) {
                throw new RuntimeException(
                        "Error: El profesional con ID " + historial.getHisRegistradoPor() + " no existe.");
            }
        }

        // RN-CLI-010
        if (historial.getHisFechaFin() != null
                && historial.getHisFechaFin()
                        .isBefore(historial.getHisFechaInicio())) {

            throw new RuntimeException(
                    "La fecha de fin no puede ser menor que la fecha de inicio.");
        }

        // RN-CLI-007
        if (historial.getHisEstado() == null) {
            throw new RuntimeException("Debe seleccionar un estado para el historial.");
        }

        // RN-CLI-008
        if (historial.getHisEstado().name().equals("FINALIZADO")
                && historial.getHisFechaFin() == null) {

            throw new RuntimeException(
                    "Un historial FINALIZADO debe tener fecha de fin.");
        }

        // RN-CLI-009
        if (historial.getHisEstado().name().equals("CRONICO")
                && historial.getHisFechaFin() != null) {

            throw new RuntimeException(
                    "Un historial CRONICO no debe tener fecha de fin.");
        }

        // RN-CLI-023
        if (!expedienteDAO.existsById(historial.getExpId())) {
            throw new RuntimeException("El expediente no existe.");
        }

        historial.setHisFechaRegistro(LocalDate.now());
        historial.setHisEstadoBorrar(false);
        HistorialDeportivo historialGuardado = historialDeportivoDAO.save(historial);

        expedienteService.recalcularAptitud(
                historial.getExpId());

        return historialGuardado;
        
    }

    // ACTUALIZAR
    public HistorialDeportivo actualizar(HistorialDeportivo historial) {
        // Buscar el historial existente
        HistorialDeportivo historialExistente = historialDeportivoDAO
                .findById(historial.getHisId())
                .orElseThrow(() -> new RuntimeException("Historial no encontrado."));

        // RN-CLI-007
        if (historial.getHisEstado() == null) {
            throw new RuntimeException("Debe seleccionar un estado.");
        }

        // RN-CLI-008
        if (historial.getHisEstado().name().equals("FINALIZADO")
                && historial.getHisFechaFin() == null) {

            throw new RuntimeException(
                    "Un historial FINALIZADO debe tener fecha de fin.");
        }

        // RN-CLI-009
        if (historial.getHisEstado().name().equals("CRONICO")
                && historial.getHisFechaFin() != null) {

            throw new RuntimeException(
                    "Un historial CRONICO no debe tener fecha de fin.");
        }

        // RN-CLI-0 fecha
        if (historial.getHisFechaFin() != null
                && historial.getHisFechaFin()
                        .isBefore(historial.getHisFechaInicio())) {

            throw new RuntimeException(
                    "La fecha de fin no puede ser menor que la fecha de inicio.");
        }
        // RN-CLI-011
        if (historialExistente.getHisEstadoBorrar()) {
            throw new RuntimeException("No se puede modificar un historial eliminado.");
        }

        // RN-CLI-023
        if (!expedienteDAO.existsById(historial.getExpId())) {
            throw new RuntimeException("El expediente no existe.");
        }

        HistorialDeportivo historialActualizado = historialDeportivoDAO.save(historial);

        expedienteService.recalcularAptitud(
                historial.getExpId());

        return historialActualizado;
    }

    // ELIMINAR
    public HistorialDeportivo eliminar(Long id) {

        HistorialDeportivo historial = historialDeportivoDAO.findById(id)
                .orElseThrow(() -> new RuntimeException("Historial no encontrado."));

        historial.setHisEstadoBorrar(true);

        HistorialDeportivo historialEliminado = historialDeportivoDAO.save(historial);

        expedienteService.recalcularAptitud(
                historial.getExpId());

        return historialEliminado;
    }

}
