import { BibliotecaException } from "./BibliotecaException";

export class ItemNaoEncontradoException extends BibliotecaException {
    constructor() {
        super("Item não encontrado no acervo.");
    }
}