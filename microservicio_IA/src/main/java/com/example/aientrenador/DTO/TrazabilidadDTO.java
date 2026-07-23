package com.example.aientrenador.DTO;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor

public class TrazabilidadDTO{
    Long tra_id;
    Double tra_peso;
    Double tra_estatura;
    Double tra_imc;
    Double tra_perimetro_abdominal;
    Double tra_perimetro_cadera;
    Double tra_porcentaje_grasa;
    Double tra_porcentaje_musculo;
    int tra_frecuencia_cardiaca;
    Double tra_saturacion_oxigeno;

    public Long getTra_id() {
        return tra_id;
    }

    public void setTra_id(Long tra_id) {
        this.tra_id = tra_id;
    }

    public Double getTra_estatura() {
        return tra_estatura;
    }

    public void setTra_estatura(Double tra_estatura) {
        this.tra_estatura = tra_estatura;
    }

    public Double getTra_peso() {
        return tra_peso;
    }

    public void setTra_peso(Double tra_peso) {
        this.tra_peso = tra_peso;
    }

    public Double getTra_imc() {
        return tra_imc;
    }

    public void setTra_imc(Double tra_imc) {
        this.tra_imc = tra_imc;
    }

    public Double getTra_perimetro_abdominal() {
        return tra_perimetro_abdominal;
    }

    public void setTra_perimetro_abdominal(Double tra_perimetro_abdominal) {
        this.tra_perimetro_abdominal = tra_perimetro_abdominal;
    }

    public Double getTra_saturacion_oxigeno() {
        return tra_saturacion_oxigeno;
    }

    public void setTra_saturacion_oxigeno(Double tra_saturacion_oxigeno) {
        this.tra_saturacion_oxigeno = tra_saturacion_oxigeno;
    }

    public int getTra_frecuencia_cardiaca() {
        return tra_frecuencia_cardiaca;
    }

    public void setTra_frecuencia_cardiaca(int tra_frecuencia_cardiaca) {
        this.tra_frecuencia_cardiaca = tra_frecuencia_cardiaca;
    }

    public Double getTra_porcentaje_musculo() {
        return tra_porcentaje_musculo;
    }

    public void setTra_porcentaje_musculo(Double tra_porcentaje_musculo) {
        this.tra_porcentaje_musculo = tra_porcentaje_musculo;
    }

    public Double getTra_perimetro_cadera() {
        return tra_perimetro_cadera;
    }

    public void setTra_perimetro_cadera(Double tra_perimetro_cadera) {
        this.tra_perimetro_cadera = tra_perimetro_cadera;
    }

    public Double getTra_porcentaje_grasa() {
        return tra_porcentaje_grasa;
    }

    public void setTra_porcentaje_grasa(Double tra_porcentaje_grasa) {
        this.tra_porcentaje_grasa = tra_porcentaje_grasa;
    }
}
