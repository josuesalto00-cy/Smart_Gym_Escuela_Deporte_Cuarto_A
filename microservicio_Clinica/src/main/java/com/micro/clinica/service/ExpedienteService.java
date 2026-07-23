package com.micro.clinica.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.micro.clinica.dto.PersonaApiDTO;
import com.micro.clinica.dto.ServiceConsultaPersona;
import com.micro.clinica.dao.ExpedienteDAO;
import com.micro.clinica.model.Expediente;
import com.micro.clinica.dao.HistorialDeportivoDAO;
import com.micro.clinica.model.enums.HistorialEstado;

@Service
public class ExpedienteService {

    @Autowired
    private ExpedienteDAO expedienteDAO;
    @Autowired
    private HistorialDeportivoDAO historialDeportivoDAO;
    @Autowired
    private ServiceConsultaPersona serviceConsultaPersona;

    // LISTAR
    public List<Expediente> listar() {
        return expedienteDAO.findByExpEstadoBorrarFalse();
    }

    // BUSCAR POR ID
    public Expediente buscarPorId(Long id) {
        return expedienteDAO.findById(id)
                .orElseThrow(() -> new RuntimeException("Expediente no encontrado."));
    }

    // BUSCAR POR ID DE PERSONA
    public Expediente buscarPorPerId(Long perId) {
        Expediente expediente = expedienteDAO.findByPerIdAndExpEstadoBorrarFalse(perId);
        if (expediente == null) {
            throw new RuntimeException("Expediente no encontrado para la persona con ID " + perId + ".");
        }
        return expediente;
    }

    // CREAR
    public Expediente crear(Expediente expediente) {

        // SE INTREGRA MICROSERVICIO
        PersonaApiDTO personaExterna = serviceConsultaPersona.obtenerPersonaPorId(expediente.getPerId());
        if (personaExterna == null) {
            throw new RuntimeException(
                    "Error: La persona con ID " + expediente.getPerId() + " no existe en el registro global.");
        }

        if (expedienteDAO.existsByPerId(expediente.getPerId())) {
            throw new RuntimeException("La persona ya posee un expediente deportivo.");
        }

        expediente.setExpFechaApertura(LocalDate.now());
        expediente.setExpFechaActualizacion(LocalDateTime.now());
        expediente.setExpEstadoBorrar(false);

        return expedienteDAO.save(expediente);
    }

    // ACTUALIZAR
    public Expediente actualizar(Expediente expediente) {

        Expediente existente = expedienteDAO.findById(expediente.getExpId())
                .orElseThrow(() -> new RuntimeException("Expediente no encontrado."));

        if (existente.getExpEstadoBorrar()) {
            throw new RuntimeException("No se puede modificar un registro eliminado.");
        }

        PersonaApiDTO personaExterna = serviceConsultaPersona.obtenerPersonaPorId(expediente.getPerId());
        if (personaExterna == null) {
            throw new RuntimeException("Error: No se puede asociar el expediente. La persona con ID "
                    + expediente.getPerId() + " no existe.");
        }

        existente.setPerId(expediente.getPerId());
        existente.setExpAptoEntrenar(expediente.getExpAptoEntrenar());
        existente.setExpObservaciones(expediente.getExpObservaciones());
        existente.setExpProximaRevision(expediente.getExpProximaRevision());
        existente.setExpFechaActualizacion(LocalDateTime.now());

        return expedienteDAO.save(existente);
    }

    // ELIMINAR (soft delete)
    public Expediente eliminar(Long id) {
        Expediente expediente = expedienteDAO.findById(id)
                .orElseThrow(() -> new RuntimeException("Expediente no encontrado."));

        expediente.setExpEstadoBorrar(true);

        return expedienteDAO.save(expediente);
    }

    public void recalcularAptitud(Long expedienteId) {

        Expediente expediente = expedienteDAO.findById(expedienteId)
                .orElseThrow(() -> new RuntimeException("Expediente no encontrado."));

        boolean tieneHistorialActivo = historialDeportivoDAO.existsByExpIdAndHisEstadoAndHisEstadoBorrarFalse(
                expedienteId,
                HistorialEstado.ACTIVO);

        expediente.setExpAptoEntrenar(!tieneHistorialActivo);

        expedienteDAO.save(expediente);

    }

}
