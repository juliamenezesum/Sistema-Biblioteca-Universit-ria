export class Usuario {
    constructor(
        public matricula: string,
        public nome: string,
        public bloqueado: boolean = false
    ) {}
}