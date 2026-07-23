package com.smartgym.usuarios.exception;

public class NicknameYaExisteException extends RuntimeException {

    public NicknameYaExisteException(String mensaje) {
        super(mensaje);
    }
}