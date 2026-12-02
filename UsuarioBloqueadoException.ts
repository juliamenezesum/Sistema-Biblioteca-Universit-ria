import { BibliotecaException } from "./BibliotecaException";

export class UsuarioBloqueadoException extends BibliotecaException {
    constructor() {
        super("Este usuário está bloqueado.");
    }
}