import { terminal } from "terminal-kit";
import ColecaoUsuarios from "../../firebase/db/ColecaoUsuarios";
import exibirUsuario from "../shared/exibirUsuario";
import TerminalUtil from "../utils/TerminalUtil";
import CanceladoError from "../utils/CanceladoError";

export default async function excluirUsuario() {
    try {
        TerminalUtil.titulo("Excluir Usuário");

        const email = await TerminalUtil.campoRequerido("Email");

        const colecao = new ColecaoUsuarios();
        const usuario = await colecao.consultarPorEmail(email);

        TerminalUtil.linhaEmBranco()
        TerminalUtil.mensagem("Usuario encontrado:")
        exibirUsuario(usuario);
        TerminalUtil.linhaEmBranco()
        if (usuario) {
            const confirmacao = await TerminalUtil.confirmacao(
                "Deseja excluir esse usuario?",
            );

            if (confirmacao) {
                await colecao.excluir(usuario);
                TerminalUtil.sucesso("Usuário foi excluido com sucesso!");
            }
        }

        await TerminalUtil.esperarEnter();
    } catch (e) {
        if (e instanceof CanceladoError) {
            await TerminalUtil.cancelado();
        } else {
            throw e;
        }
    }
}
