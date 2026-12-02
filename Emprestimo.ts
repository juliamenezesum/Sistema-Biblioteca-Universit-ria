import { Usuario } from "./Usuario";
import { ItemAcervo } from "./ItemAcervo";

export class Emprestimo {
    public dataEmprestimo: Date;
    public dataDevolucao: Date;

    constructor(
        public usuario: Usuario,
        public item: ItemAcervo
    ) {
        this.dataEmprestimo = new Date();

        this.dataDevolucao = new Date();
        this.dataDevolucao.setDate(
            this.dataDevolucao.getDate() + item.prazoEmprestimoDias()
        );
    }
}