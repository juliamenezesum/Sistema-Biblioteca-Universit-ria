"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Biblioteca_1 = require("./services/Biblioteca");
const Livro_1 = require("./models/Livro");
const DVD_1 = require("./models/DVD");
const Periodico_1 = require("./models/Periodico");
const Equipamento_1 = require("./models/Equipamento");
const Usuario_1 = require("./models/Usuario");
const biblioteca = new Biblioteca_1.Biblioteca();
const usuario1 = new Usuario_1.Usuario("001", "Ana");
const usuario2 = new Usuario_1.Usuario("002", "Carlos");
const usuario3 = new Usuario_1.Usuario("003", "Maria", true);
biblioteca.cadastrarUsuario(usuario1);
biblioteca.cadastrarUsuario(usuario2);
biblioteca.cadastrarUsuario(usuario3);
biblioteca.cadastrarItem(new Livro_1.Livro("L01", "Dom Casmurro"));
biblioteca.cadastrarItem(new Livro_1.Livro("L02", "O Pequeno Príncipe"));
biblioteca.cadastrarItem(new DVD_1.DVD("D01", "Documentário"));
biblioteca.cadastrarItem(new DVD_1.DVD("D02", "Filme educativo"));
biblioteca.cadastrarItem(new Periodico_1.Periodico("P01", "Revista Ciência"));
biblioteca.cadastrarItem(new Periodico_1.Periodico("P02", "Revista Tecnologia"));
biblioteca.cadastrarItem(new Equipamento_1.Equipamento("E01", "Notebook"));
biblioteca.cadastrarItem(new Equipamento_1.Equipamento("E02", "Projetor"));
function testar(titulo, operacao) {
    console.log("\n" + titulo);
    try {
        operacao();
        console.log("Operação realizada com sucesso.");
    }
    catch (erro) {
        if (erro instanceof Error) {
            console.log("Erro:", erro.message);
        }
    }
}
testar("Empréstimo do livro L01", () => {
    const emprestimo = biblioteca.emprestarItem("001", "L01");
    console.log("Data de devolução:", emprestimo.dataDevolucao);
});
testar("Empréstimo do DVD D01", () => {
    biblioteca.emprestarItem("002", "D01");
});
testar("Empréstimo do periódico P01", () => {
    biblioteca.emprestarItem("001", "P01");
});
testar("Tentar emprestar novamente o livro L01", () => {
    biblioteca.emprestarItem("002", "L01");
});
testar("Tentar empréstimo com usuário inexistente", () => {
    biblioteca.emprestarItem("999", "L02");
});
testar("Tentar empréstimo com usuário bloqueado", () => {
    biblioteca.emprestarItem("003", "L02");
});
testar("Tentar emprestar item inexistente", () => {
    biblioteca.emprestarItem("001", "X99");
});
testar("Devolver livro L01", () => {
    biblioteca.devolverItem("L01");
});
testar("Devolver DVD D01", () => {
    biblioteca.devolverItem("D01");
});
console.log("\nItens disponíveis:");
biblioteca.listarItensDisponiveis().forEach(item => {
    console.log(item.codigo + " - " + item.titulo);
});
