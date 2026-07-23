package com.micro.entrenamiento.Controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.micro.entrenamiento.DTO.AnalisisResponseDTO;
import com.micro.entrenamiento.Service.AnalisisService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/analisis")
@RequiredArgsConstructor
public class AnalisisController {

    private final AnalisisService analisisService;

    @PostMapping("/{perId}")
    public ResponseEntity<Void> guardar(@PathVariable Long perId, @RequestBody AnalisisResponseDTO dto) {
        analisisService.guardar(perId, dto);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{perId}") 
    public ResponseEntity<AnalisisResponseDTO> obtenerPorPersona(@PathVariable Long perId) {
        try {
            AnalisisResponseDTO dto = analisisService.obtenerPorPersona(perId);
            return ResponseEntity.ok(dto);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
