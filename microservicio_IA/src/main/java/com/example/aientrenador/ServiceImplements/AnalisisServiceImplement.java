package com.example.aientrenador.ServiceImplements;

import com.example.aientrenador.DTO.AnalisisRequestDTO;
import com.example.aientrenador.DTO.AnalisisResponseDTO;
import com.example.aientrenador.DTO.HistorialClinicoDTO;
import com.example.aientrenador.DTO.TrazabilidadDTO;
import com.example.aientrenador.Service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;


@Service
@RequiredArgsConstructor
public class AnalisisServiceImplement implements AnalisisService {

    private final GeminiService geminiService;
    private final PromptService promptService;
    private final ResponseParserService responseParserService;
    private final PlanGeneratorService planGeneratorService;

    private final ClinicaClient clinicaClient;
    private final TrazabilidadClient trazabilidadClient;

    @Override
    public AnalisisResponseDTO analizar(AnalisisRequestDTO request) {

        HistorialClinicoDTO historial = clinicaClient.obtenerClinica(request.getHistorialClinicoDTO().getHis_id());

        TrazabilidadDTO trazabilidad = trazabilidadClient.buscarTrazabilidad(request.getTrazabilidadDTO().getTra_id());

        // Guardar la información obtenida en el request
        request.setHistorialClinicoDTO(historial);
        request.setTrazabilidadDTO(trazabilidad);

        String prompt = promptService.generarPrompt(request);

        String respuestaLLM = geminiService.generarRespuesta(prompt);

        AnalisisResponseDTO respuesta = responseParserService.convertir(respuestaLLM);

        return planGeneratorService.generarPlan(respuesta);
    }
}
