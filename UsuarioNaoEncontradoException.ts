import { BibliotecaException } from "./BibliotecaException";

export class UsuarioNaoEncontradoException extends BibliotecaException {
    constructor() {
        super("Usuário não encontrado.");
    }
}