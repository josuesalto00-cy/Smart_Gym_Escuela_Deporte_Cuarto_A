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

import com.micro.clinica.model.Expediente;
import com.micro.clinica.service.ExpedienteService;

@RestController
@RequestMapping("/api/clinica/expediente")
// @CrossOrigin(origins = "http://localhost:3004")
public class ExpedienteController {

    @Autowired
    private ExpedienteService expedienteService;

    @GetMapping("/lista")
    public List<Expediente> listar() {
        return expedienteService.listar();
    }

    @GetMapping("/buscar/{id}")
    public Expediente buscarPorId(@PathVariable Long id) {
        return expedienteService.buscarPorId(id);
    }

    @GetMapping("/buscarPorPersona/{perId}")
    public Expediente buscarPorPerId(@PathVariable Long perId) {
        return expedienteService.buscarPorPerId(perId);
    }

    @PostMapping("/crear")
    public Expediente crear(@RequestBody Expediente expediente) {
        return expedienteService.crear(expediente);
    }

    @PutMapping("/actualizar")
    public Expediente actualizar(@RequestBody Expediente expediente) {
        return expedienteService.actualizar(expediente);
    }

    @DeleteMapping("/eliminar/{id}")
    public Expediente eliminar(@PathVariable Long id) {
        return expedienteService.eliminar(id);
    }

}
