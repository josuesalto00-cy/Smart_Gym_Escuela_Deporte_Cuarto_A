package com.micro.entrenamiento.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.micro.entrenamiento.DAO.EjercicioDAO;
import com.micro.entrenamiento.Model.Ejercicio;

@Service
public class EjercicioService {

    @Autowired
    private EjercicioDAO _ejercicioDAO;

    public List<Ejercicio> listar() {
        return _ejercicioDAO.findAll();
    }

    public Optional<Ejercicio> buscarPorId(Long ejeId) {
        return _ejercicioDAO.findById(ejeId);
    }

    public Ejercicio crear(Ejercicio pEjercicio) {
        return _ejercicioDAO.save(pEjercicio);
    }

    public Ejercicio actualizar(Ejercicio pEjercicio) {
        return _ejercicioDAO.save(pEjercicio);
    }

    public void eliminar(Long id) {
        _ejercicioDAO.deleteById(id);
    }
}