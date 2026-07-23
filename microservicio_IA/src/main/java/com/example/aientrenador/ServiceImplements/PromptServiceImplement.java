package com.example.aientrenador.ServiceImplements;

import com.example.aientrenador.DTO.AnalisisRequestDTO;
import com.example.aientrenador.Service.PromptService;
import org.springframework.stereotype.Service;

@Service
public class PromptServiceImplement implements PromptService {

    @Override
    public String generarPrompt(AnalisisRequestDTO request) {
        return """
                Devuelve únicamente JSON válido.
                
                REGLAS DE RESPUESTA:
                - No uses Markdown.
                - No uses bloques ```json.
                - No agregues explicaciones antes ni después.
                - La respuesta debe comenzar exactamente con { y terminar exactamente con }.
                - No cambies los nombres de las propiedades.
                - No elimines propiedades aunque algún dato sea desconocido.
                - Si no existe información suficiente, usa valores vacíos o listas vacías.
                - Mantén exactamente la estructura JSON indicada.
                
                Eres un entrenador personal, nutricionista y fisioterapeuta profesional especializado en planes personalizados.
                
                Tu tarea es analizar la información del usuario y generar un plan integral de entrenamiento, nutrición y recomendaciones de seguridad.
                
               ==========================
               HISTORIAL CLÍNICO
               ==========================
                
               Tipo de lesión o condición: %s
               Zona afectada: %s
               Descripción: %s
                
                ==========================
                TRAZABILIDAD
                ==========================
                
                Estatura: %.2f cm
                Peso: %.2f kg
                IMC: %.2f
                                                                                 Perímetro abdominal: %.2f cm
                                                                                 Perímetro de cadera: %.2f cm
                                                                                 Porcentaje de grasa corporal: %.2f%%
                                                                                 Porcentaje de músculo: %.2f%%
                                                                                 Frecuencia cardíaca: %d bpm
                                                                                 Saturación de oxígeno: %.2f%%
                
                                                                                 ==========================
                                                                                 OBJETIVO
                                                                                 ==========================
                
                                                                                 Genera una rutina semanal totalmente personalizada.
                
                                                                                 Debes considerar:
                
                                                                                 - Estado físico.
                                                                                 - Composición corporal.
                                                                                 - Riesgos clínicos.
                                                                                 - Lesiones existentes.
               - Nivel de condición física.
               - Seguridad del usuario.
                
               La respuesta debe contener únicamente JSON válido.
                
                
                ==========================
                ESTRUCTURA OBLIGATORIA DE RESPUESTA
                ==========================
                
                La respuesta debe tener EXACTAMENTE estas propiedades:
                
                {
                                         "plan_entrenamiento_semanal": {
                                            "titulo": "",
                                            "objetivo": "",
                                            "frecuencia": "",
                                            "estructura_sesion": [],
                                            "dias_entrenamiento": {
                                                "lunes": {
                                                    "tipo": "",
                                                    "ejercicios": [],
                                                    "justificacion": ""
                                                },
                                                "martes": {
                                                    "tipo": "",
                                                    "ejercicios": [],
                                                    "justificacion": ""
                                                },
                                                "miercoles": {
                                                    "tipo": "",
                                                    "ejercicios": [],
                                                    "justificacion": ""
                                                },
                                                "jueves": {
                                                    "tipo": "",
                                                    "ejercicios": [],
                                                    "justificacion": ""
                                                },
                                                "viernes": {
                                                    "tipo": "",
                                                    "ejercicios": [],
                                                    "justificacion": ""
                                                },
                                                "sabado": {
                                                    "tipo": "",
                                                    "ejercicios": [],
                                                    "justificacion": ""
                                                },
                                                "domingo": {
                                                    "tipo": "",
                                                    "ejercicios": [],
                                                    "justificacion": ""
                                                }
                                            },
                                            "notas_generales": ""
                                         },
                
                                         "plan_nutricional": {
                                            "titulo": "",
                                            "objetivo": "",
                                            "principios_clave": [],
                                            "ejemplo_dia_alimentacion": {
                                                "desayuno": "",
                                                "media_manana": "",
                                                "almuerzo": "",
                                                "media_tarde": "",
                                                "cena": ""
                                            },
                                            "Imagenes de la comida":"",
                                            "justificacion": ""
                                         },
                
                                         "ejercicios_recomendados": {
                                            "titulo": "",
                                            "descripcion": "",
                                            "lista": [],
                                            "justificacion": ""
                                         },
                
                                         "ejercicios_a_evitar": {
                                            "titulo": "",
                                            "descripcion": "",
                                            "lista": [],
                                            "justificacion": ""
                                         },
                
                                         "recomendaciones_seguridad": {
                                            "titulo": "",
                                            "lista": [],
                                            "justificacion": ""
                                         },
                
                                         "riesgos_encontrados": {
                                            "titulo": "",
                                            "lista": [],
                                            "justificacion": ""
                                         },
                
                                         "consejos_para_mejorar_rendimiento": {
                                            "titulo": "",
                                            "lista": [],
                                            "justificacion": ""
                                         }
                
                                        }
                
                IMPORTANTE:
                No cambies:
                - plan_entrenamiento_semanal
                - plan_nutricional
                - ejercicios_recomendados
                - ejercicios_a_evitar
                - recomendaciones_seguridad
                - riesgos_encontrados
                - consejos_para_mejorar_rendimiento
                
                Son nombres obligatorios para el sistema.
        """
                .formatted(

                        request.getHistorialClinicoDTO().getHis_id(),
                        request.getHistorialClinicoDTO().getHis_tipo(),
                        request.getHistorialClinicoDTO().getHis_zona(),
                        request.getHistorialClinicoDTO().getHis_descripcion(),


                        request.getTrazabilidadDTO().getTra_id(),
                        request.getTrazabilidadDTO().getTra_estatura(),
                        request.getTrazabilidadDTO().getTra_peso(),
                        request.getTrazabilidadDTO().getTra_imc(),
                        request.getTrazabilidadDTO().getTra_perimetro_abdominal(),
                        request.getTrazabilidadDTO().getTra_saturacion_oxigeno(),
                        request.getTrazabilidadDTO().getTra_frecuencia_cardiaca(),
                        request.getTrazabilidadDTO().getTra_porcentaje_musculo(),
                        request.getTrazabilidadDTO().getTra_perimetro_cadera(),
                        request.getTrazabilidadDTO().getTra_porcentaje_grasa()

                );
    }
}
