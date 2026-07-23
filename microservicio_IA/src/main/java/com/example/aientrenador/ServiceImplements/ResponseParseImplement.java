package com.example.aientrenador.ServiceImplements;

import com.example.aientrenador.DTO.AnalisisResponseDTO;
import com.example.aientrenador.Service.ResponseParserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

@Service
@RequiredArgsConstructor
public class ResponseParseImplement implements ResponseParserService {

    private final ObjectMapper objectMapper;

    @Override
    public AnalisisResponseDTO convertir(String respuesta) {
        try {

            respuesta = respuesta
                    .replace("```json", "")
                    .replace("```", "")
                    .trim();


            return objectMapper.readValue(
                    respuesta,
                    AnalisisResponseDTO.class
            );


        } catch (Exception e) {

            System.out.println("RESPUESTA QUE ENVIO GEMINI:");
            System.out.println(respuesta);

            throw new RuntimeException(
                    "Error al convertir la respuesta del LLM",
                    e
            );
        }
    }
}
