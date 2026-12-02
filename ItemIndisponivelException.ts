import { BibliotecaException } from "./BibliotecaException";

export class ItemIndisponivelException extends BibliotecaException {
    constructor() {
        super("Este item não está disponível para empréstimo.");
    }
}