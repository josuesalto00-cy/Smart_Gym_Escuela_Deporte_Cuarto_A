package com.micro.nutricion.Service;

import com.micro.nutricion.DAO.ComidaDAO;
import com.micro.nutricion.Model.Comida;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ComidaService {

    @Autowired
    private ComidaDAO _comidaDAO;

    public List<Comida> listar() {
        return _comidaDAO.findAll();
    }

    public Optional<Comida> obtenerPorId(Long id) {
        return _comidaDAO.findById(id);
    }

    public Comida crear(Comida comida) {
        if (_comidaDAO.existsByNombre(comida.getNombre())) {
            throw new RuntimeException("Ya existe una comida con el nombre: " + comida.getNombre());
        }
        return _comidaDAO.save(comida);
    }

    public Comida actualizar(Comida comida) {
        if (!_comidaDAO.existsById(comida.getId())) {
            throw new RuntimeException("Comida no encontrada con id: " + comida.getId());
        }
        return _comidaDAO.save(comida);
    }

    public void eliminar(Comida comida) {
        if (!_comidaDAO.existsById(comida.getId())) {
            throw new RuntimeException("Comida no encontrada con id: " + comida.getId());
        }
        _comidaDAO.delete(comida);
    }
}
