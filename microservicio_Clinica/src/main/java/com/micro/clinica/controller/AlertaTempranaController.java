package com.micro.clinica.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.micro.clinica.model.AlertaTemprana;
import com.micro.clinica.service.AlertaTempranaService;

@RestController
@RequestMapping("/api/clinica/alertas")
// @CrossOrigin(origins = "http://localhost:3004")
public class AlertaTempranaController {

    @Autowired
    private AlertaTempranaService alertaTempranaService;

    @GetMapping("/lista")
    public List<AlertaTemprana> listar() {
        return alertaTempranaService.listar();
    }

    @GetMapping("/buscar/{id}")
    public AlertaTemprana buscarPorId(@PathVariable Long id) {
        return alertaTempranaService.buscarPorId(id);
    }

    @GetMapping("/buscarPorExpediente/{expId}")
    public List<AlertaTemprana> buscarPorExpediente(@PathVariable Long expId) {
        return alertaTempranaService.buscarPorExpediente(expId);
    }

    @PostMapping("/crear")
    public AlertaTemprana crear(@RequestBody AlertaTemprana alerta) {
        return alertaTempranaService.crear(alerta);
    }

    @PutMapping("/actualizar")
    public AlertaTemprana actualizar(@RequestBody AlertaTemprana alerta) {
        return alertaTempranaService.actualizar(alerta);
    }

    @DeleteMapping("/eliminar/{id}")
    public void eliminar(@PathVariable Long id) {
        alertaTempranaService.eliminar(id);
    }

}
