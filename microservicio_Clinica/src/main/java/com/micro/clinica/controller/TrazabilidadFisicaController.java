package com.micro.clinica.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.micro.clinica.model.TrazabilidadFisica;
import com.micro.clinica.service.TrazabilidadFisicaService;

@RestController
@RequestMapping("/api/clinica/trazabilidad")
// @CrossOrigin(origins = "http://localhost:3004")
public class TrazabilidadFisicaController {

    @Autowired
    private TrazabilidadFisicaService trazabilidadFisicaService;

    @GetMapping("/lista")
    public List<TrazabilidadFisica> listar() {
        return trazabilidadFisicaService.listar();
    }

    @GetMapping("/buscar/{id}")
    public TrazabilidadFisica buscarPorId(@PathVariable Long id) {
        return trazabilidadFisicaService.buscarPorId(id);
    }

    @GetMapping("/buscarPorExpediente/{expId}")
    public List<TrazabilidadFisica> buscarPorExpediente(@PathVariable Long expId) {
        return trazabilidadFisicaService.buscarPorExpediente(expId);
    }

    @GetMapping("/buscarPorPersona/{perId}")
    public List<TrazabilidadFisica> buscarPorPersona(@PathVariable Long perId) {
        return trazabilidadFisicaService.buscarPorPersona(perId);
    }

    @PostMapping("/crear")
    public TrazabilidadFisica crear(@RequestBody TrazabilidadFisica trazabilidad) {
        return trazabilidadFisicaService.crear(trazabilidad);
    }

    @PutMapping("/actualizar")
    public TrazabilidadFisica actualizar(@RequestBody TrazabilidadFisica trazabilidad) {
        return trazabilidadFisicaService.actualizar(trazabilidad);
    }

    @DeleteMapping("/eliminar/{id}")
    public TrazabilidadFisica eliminar(@PathVariable Long id) {
        return trazabilidadFisicaService.eliminar(id);
    }

}
