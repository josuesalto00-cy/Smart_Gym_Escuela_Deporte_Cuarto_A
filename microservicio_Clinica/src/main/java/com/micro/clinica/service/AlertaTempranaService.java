package com.micro.clinica.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.micro.clinica.dao.AlertaTempranaDAO;
import com.micro.clinica.dao.ExpedienteDAO;
import com.micro.clinica.dto.ProfesionalApiDTO;
import com.micro.clinica.dto.ServiceConsultaProfesional;
import com.micro.clinica.model.AlertaTemprana;
import com.micro.clinica.model.enums.AlertaOrigen;
import com.micro.clinica.model.enums.AlertaTipo;

@Service
public class AlertaTempranaService {

    @Autowired
    private AlertaTempranaDAO alertaTempranaDAO;

    @Autowired
    private ExpedienteDAO expedienteDAO;

    @Autowired
    private ServiceConsultaProfesional serviceConsultaProfesional;

    // LISTAR
    public List<AlertaTemprana> listar() {
        return alertaTempranaDAO.findAll();
    }

    // BUSCAR POR EXPEDIENTE
    public List<AlertaTemprana> buscarPorExpediente(Long expId) {
        return alertaTempranaDAO.findByExpId(expId);
    }

    // BUSCAR POR ID
    public AlertaTemprana buscarPorId(Long id) {
        return alertaTempranaDAO.findById(id)
                .orElseThrow(() -> new RuntimeException("Alerta no encontrada."));
    }

    // CREAR
    public AlertaTemprana crear(AlertaTemprana alerta) {

        // RN-CLI-023
        if (!expedienteDAO.existsById(alerta.getExpId())) {
            throw new RuntimeException("El expediente no existe.");
        }

        // RN-CLI-018
        if (alerta.getAleOrigen() == AlertaOrigen.PROFESIONAL
                && alerta.getAleProId() == null) {
            throw new RuntimeException(
                    "Cuando el origen es PROFESIONAL, el campo aleProId es obligatorio.");
        }

        if (alerta.getAleProId() != null) {
            ProfesionalApiDTO prof = serviceConsultaProfesional
                    .obtenerProfesionalPorMedUsuId(String.valueOf(alerta.getAleProId()));
            if (prof == null) {
                throw new RuntimeException(
                        "Error: El profesional con ID " + alerta.getAleProId() + " no existe.");
            }
        }

        alerta.setAleFecha(LocalDateTime.now());

        if (alerta.getAleAtendida() == null) {
            alerta.setAleAtendida(false);
        }

        return alertaTempranaDAO.save(alerta);
    }

    // ACTUALIZAR
    public AlertaTemprana actualizar(AlertaTemprana alerta) {

        return alertaTempranaDAO.save(alerta);

    }

    // ELIMINAR
    public void eliminar(Long id) {
        alertaTempranaDAO.deleteById(id);
    }

    public void generarAlertaIMC(Long expId, Double imc) {

        AlertaTemprana alerta = new AlertaTemprana();

        alerta.setExpId(expId);

        alerta.setAleOrigen(AlertaOrigen.SISTEMA);

        alerta.setAleTipo(AlertaTipo.RIESGO_LESION);

        alerta.setAleAtendida(false);

        alerta.setAleFecha(LocalDateTime.now());

        alertaTempranaDAO.save(alerta);

    }

    private AlertaTemprana crearAlertaBase(Long expId,
            AlertaTipo tipo,
            AlertaOrigen origen) {

        AlertaTemprana alerta = new AlertaTemprana();

        alerta.setExpId(expId);

        alerta.setAleTipo(tipo);

        alerta.setAleOrigen(origen);

        alerta.setAleFecha(LocalDateTime.now());

        alerta.setAleAtendida(false);

        return alerta;

    }

    public void generarAlertaIMC(Long expId) {

        AlertaTemprana alerta = crearAlertaBase(
                expId,
                AlertaTipo.RIESGO_LESION,
                AlertaOrigen.SISTEMA);

        alertaTempranaDAO.save(alerta);

    }
}
