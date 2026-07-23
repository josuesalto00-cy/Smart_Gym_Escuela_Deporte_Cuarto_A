package com.micro.nutricion.Service;

import com.micro.nutricion.DAO.HidratacionDAO;
import com.micro.nutricion.DTO.ServiceConsultaPersona;
import com.micro.nutricion.Model.Hidratacion;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class HidratacionService {

    @Autowired
    private HidratacionDAO _hidratacionDAO;

    @Autowired
    private ServiceConsultaPersona _serviceConsultaPersona;

    public Hidratacion registrar(Hidratacion hidratacion) {
        // Validar que la persona existe en el microservicio de personas
        if (_serviceConsultaPersona.obtenerPersonaPorId(hidratacion.getPersonaId()) == null) {
            throw new RuntimeException("La persona con id " + hidratacion.getPersonaId() + " no existe");
        }

        Optional<Hidratacion> existente = _hidratacionDAO.findByPersonaIdAndFecha(
                hidratacion.getPersonaId(), hidratacion.getFecha());

        if (existente.isPresent()) {
            Hidratacion registro = existente.get();
            registro.setBotellasDia(hidratacion.getBotellasDia());
            return _hidratacionDAO.save(registro);
        }

        return _hidratacionDAO.save(hidratacion);
    }

    public Optional<Hidratacion> obtenerPorId(Long id) {
        return _hidratacionDAO.findById(id);
    }

    public Optional<Hidratacion> obtenerPorPersonaYFecha(Long personaId, LocalDate fecha) {
        return _hidratacionDAO.findByPersonaIdAndFecha(personaId, fecha);
    }

    public List<Hidratacion> obtenerHistorial(Long personaId) {
        return _hidratacionDAO.findByPersonaIdOrderByFechaDesc(personaId);
    }

    public void eliminar(Long id) {
        if (!_hidratacionDAO.existsById(id)) {
            throw new RuntimeException("Registro de hidratación no encontrado con id: " + id);
        }
        _hidratacionDAO.deleteById(id);
    }
}
