package com.smartgym.usuarios.exception;

public class CorreoYaExisteException extends RuntimeException {

    public CorreoYaExisteException(String mensaje) {
        super(mensaje);
    }

}