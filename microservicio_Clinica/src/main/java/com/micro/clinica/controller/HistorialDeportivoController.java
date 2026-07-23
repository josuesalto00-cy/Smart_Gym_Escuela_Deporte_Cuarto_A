package com.micro.clinica.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.micro.clinica.model.HistorialDeportivo;
import com.micro.clinica.service.HistorialDeportivoService;

@RestController
@RequestMapping("/api/clinica/historial")
// @CrossOrigin(origins = "http://localhost:3004")
public class HistorialDeportivoController {

    @Autowired
    private HistorialDeportivoService historialDeportivoService;

    @GetMapping("/lista")
    public List<HistorialDeportivo> listar() {
        return historialDeportivoService.listar();
    }

    @GetMapping("/buscar/{id}")
    public HistorialDeportivo buscarPorId(@PathVariable Long id) {
        return historialDeportivoService.buscarPorId(id);
    }

    @GetMapping("/buscarPorExpediente/{expId}")
    public List<HistorialDeportivo> buscarPorExpediente(@PathVariable Long expId) {
        return historialDeportivoService.buscarPorExpediente(expId);
    }

    @GetMapping("/buscarPorPersona/{perId}")
    public List<HistorialDeportivo> buscarPorPersona(@PathVariable Long perId) {
        return historialDeportivoService.buscarPorPersona(perId);
    }

    @PostMapping("/crear")
    public HistorialDeportivo crear(@RequestBody HistorialDeportivo historial) {
        return historialDeportivoService.crear(historial);
    }

    @PutMapping("/actualizar")
    public HistorialDeportivo actualizar(@RequestBody HistorialDeportivo historial) {
        return historialDeportivoService.actualizar(historial);
    }

    @DeleteMapping("/eliminar/{id}")
    public void eliminar(@PathVariable Long id) {
        historialDeportivoService.eliminar(id);
    }

}
