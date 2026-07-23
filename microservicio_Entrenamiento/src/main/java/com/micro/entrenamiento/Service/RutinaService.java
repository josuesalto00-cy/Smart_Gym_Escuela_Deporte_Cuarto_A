package com.micro.entrenamiento.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.micro.entrenamiento.DAO.RutinaDAO;
import com.micro.entrenamiento.Model.Rutina;

@Service
public class RutinaService {

    @Autowired
    private RutinaDAO _rutinaDAO;

    public List<Rutina> listar() {
        return _rutinaDAO.findAll();
    }

    public Rutina buscarPorId(Long rutId) {
        return _rutinaDAO.findById(rutId).orElse(null);
    }

    public List<Rutina> listarPorPlan(Long planId) {
        return _rutinaDAO.findByPlaId(planId);
    }

    public Rutina crear(Rutina pRutina) {
        return _rutinaDAO.save(pRutina);
    }

    public Rutina actualizar(Rutina pRutina) {
        return _rutinaDAO.save(pRutina);
    }

    public void eliminar(Long id) {
        _rutinaDAO.deleteById(id);
    }
}
