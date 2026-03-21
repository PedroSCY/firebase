import { terminal } from "terminal-kit";
import ColecaoUsuarios from "../../firebase/db/ColecaoUsuarios";
import CanceladoError from "../utils/CanceladoError";
import TerminalUtil from "../utils/TerminalUtil";
import exibirUsuarios from "../shared/exibirUsuarios";

export default async function consultarUsuarioPorNome() {
    
    try{

        TerminalUtil.titulo("Consultar Usuários por Nome")

        const nome = await TerminalUtil.campoRequerido("Nome")

        TerminalUtil.linhaEmBranco

        const colecao =  new ColecaoUsuarios()
        const usuarios = await colecao.consultarPorNome(nome)

        exibirUsuarios(usuarios)
        await TerminalUtil.esperarEnter()

    }catch (e){
        if(e instanceof CanceladoError){
            TerminalUtil.cancelado()
        }else {
            throw e
        }
    }
}