package com.example.aientrenador.ServiceImplements;

import com.example.aientrenador.Service.GeminiService;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class GeminiServiceImplement implements GeminiService {

    private final ChatClient chatClient;
    @Override
    public String generarRespuesta(String prompt) {
        String respuesta = chatClient
                .prompt(prompt)
                .call()
                .content();


        System.out.println("RESPUESTA GEMINI:");
        System.out.println(respuesta);

        return respuesta;
    }
}
