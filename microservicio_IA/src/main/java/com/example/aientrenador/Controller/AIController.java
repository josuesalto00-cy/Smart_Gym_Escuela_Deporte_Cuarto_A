package com.example.aientrenador.Controller;


import com.example.aientrenador.DTO.AnalisisRequestDTO;
import com.example.aientrenador.DTO.AnalisisResponseDTO;
import com.example.aientrenador.Service.AnalisisService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/analisis")
@RequiredArgsConstructor
public class AIController {

    private final AnalisisService analisisService;

    @PostMapping
    public ResponseEntity<AnalisisResponseDTO> analizar(@Valid @RequestBody AnalisisRequestDTO request) {
        AnalisisResponseDTO respuesta = analisisService.analizar(request);
        return ResponseEntity.ok(respuesta);
    }
}
