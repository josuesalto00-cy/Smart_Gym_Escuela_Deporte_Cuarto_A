package com.micro.entrenamiento.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.micro.entrenamiento.DAO.RutinaEjercicioDAO;
import com.micro.entrenamiento.Model.RutinaEjercicio;

@Service
public class RutinaEjercicioService {

    @Autowired
    private RutinaEjercicioDAO _rutinaEjercicioDAO;

    public List<RutinaEjercicio> listar() {
        return _rutinaEjercicioDAO.findAll();
    }

    public RutinaEjercicio buscarPorId(Long rutEjeId) {
        return _rutinaEjercicioDAO.findById(rutEjeId).orElse(null);
    }

    public List<RutinaEjercicio> listarPorRutina(Long rutinaId) {
        return _rutinaEjercicioDAO.findByRutIdOrderByOrdenAsc(rutinaId);
    }

    public RutinaEjercicio crear(RutinaEjercicio pRutinaEjercicio) {
        return _rutinaEjercicioDAO.save(pRutinaEjercicio);
    }

    public RutinaEjercicio actualizar(RutinaEjercicio pRutinaEjercicio) {
        return _rutinaEjercicioDAO.save(pRutinaEjercicio);
    }

    public void eliminar(Long id) {
        _rutinaEjercicioDAO.deleteById(id);
    }

    public void eliminarPorRutina(Long rutinaId) {
        _rutinaEjercicioDAO.deleteByRutId(rutinaId);
    }
}
