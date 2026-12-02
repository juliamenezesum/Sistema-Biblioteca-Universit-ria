import { Usuario } from "../models/Usuario";
import { ItemAcervo } from "../models/ItemAcervo";
import { Emprestimo } from "../models/Emprestimo";

import { ItemIndisponivelException } from "../exceptions/ItemIndisponivelException";
import { UsuarioBloqueadoException } from "../exceptions/UsuarioBloqueadoException";
import { ItemNaoEncontradoException } from "../exceptions/ItemNaoEncontradoException";
import { UsuarioNaoEncontradoException } from "../exceptions/UsuarioNaoEncontradoException";

export class Biblioteca {
    private usuarios: Usuario[] = [];
    private itens: ItemAcervo[] = [];
    private emprestimos: Emprestimo[] = [];

    cadastrarUsuario(usuario: Usuario): void {
        this.usuarios.push(usuario);
    }

    cadastrarItem(item: ItemAcervo): void {
        this.itens.push(item);
    }

    emprestarItem(matricula: string, codigo: string): Emprestimo {
        const usuario = this.usuarios.find(
            u => u.matricula === matricula
        );

        if (!usuario) {
            throw new UsuarioNaoEncontradoException();
        }

        if (usuario.bloqueado) {
            throw new UsuarioBloqueadoException();
        }

        const item = this.itens.find(
            i => i.codigo === codigo
        );

        if (!item) {
            throw new ItemNaoEncontradoException();
        }

        if (!item.verificarDisponibilidade()) {
            throw new ItemIndisponivelException();
        }

        item.marcarComoEmprestado();

        const emprestimo = new Emprestimo(usuario, item);

        this.emprestimos.push(emprestimo);

        return emprestimo;
    }

    devolverItem(codigo: string): void {
        const emprestimo = this.emprestimos.find(
            e => e.item.codigo === codigo
        );

        if (!emprestimo) {
            throw new ItemNaoEncontradoException();
        }

        emprestimo.item.marcarComoDevolvido();

        this.emprestimos = this.emprestimos.filter(
            e => e.item.codigo !== codigo
        );
    }

    listarItensDisponiveis(): ItemAcervo[] {
        return this.itens.filter(
            item => item.verificarDisponibilidade()
        );
    }
}