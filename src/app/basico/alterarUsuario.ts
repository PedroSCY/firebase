import ColecaoUsuarios from "../../firebase/db/ColecaoUsuarios";
import exibirUsuario from "../shared/exibirUsuario";
import CanceladoError from "../utils/CanceladoError";
import TerminalUtil from "../utils/TerminalUtil";

export default async function alterarUsuario() {

    try{

        TerminalUtil.titulo("Alterar Usuário")
        
        TerminalUtil.mensagem("Usuário a ser alterado:")
        const emailPesquisa = await TerminalUtil.campoRequerido("Email")
        TerminalUtil.info("Consultando usuário...")
        
        const colecao = new ColecaoUsuarios()
        const usuarioAtual = await colecao.consultarPorEmail(emailPesquisa)
        
        if(!usuarioAtual) {
            exibirUsuario(usuarioAtual)
            await TerminalUtil.esperarEnter()
            return
        }
        TerminalUtil.titulo("Alterar Usuário")
        
        TerminalUtil.mensagem("Altere os dados abaixo:")
        const nome = await TerminalUtil.campoRequerido("Nome", usuarioAtual.nome)
        const email = await TerminalUtil.campoRequerido("Email", usuarioAtual.email)
        const tagsBrutas = await TerminalUtil.campoRequerido("Tags [,]", usuarioAtual.tags.join(","), true)
        const tags = tagsBrutas.split(",")

        const usuario = usuarioAtual.clone({nome, email, tags})
        await colecao.salvar(usuario)

        if(usuario.email !== usuarioAtual.email){
            await colecao.excluir(usuarioAtual)
        }
 
        TerminalUtil.sucesso("Usuário foi atualizado com sucesso!")
        await TerminalUtil.esperarEnter()

    } catch(e) {
            if(e instanceof CanceladoError) {
                await TerminalUtil.cancelado()
            } else {
                throw e
            }
        }
}

