package com.micro.entrenamiento.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.micro.entrenamiento.DAO.EjecucionRutinaDAO;
import com.micro.entrenamiento.Model.EjecucionRutina;

@Service
public class EjecucionRutinaService {

    @Autowired
    private EjecucionRutinaDAO _ejecucionRutinaDAO;

    public List<EjecucionRutina> listar() {
        return _ejecucionRutinaDAO.findAll();
    }

    public List<EjecucionRutina> listarPorPersona(Long perId) {
        return _ejecucionRutinaDAO.findByPerId(perId);
    }

    public EjecucionRutina buscarPorRutEjeId(Long rutEjeId) {
        return _ejecucionRutinaDAO.findFirstByRutEjeIdOrderByIdDesc(rutEjeId);
    }

    public EjecucionRutina registrar(EjecucionRutina pEjecucion) {
        return _ejecucionRutinaDAO.save(pEjecucion);
    }

    public void eliminar(Long id) {
        _ejecucionRutinaDAO.deleteById(id);
    }
}
