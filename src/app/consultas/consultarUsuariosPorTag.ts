import { terminal } from "terminal-kit";
import ColecaoUsuarios from "../../firebase/db/ColecaoUsuarios";
import CanceladoError from "../utils/CanceladoError";
import TerminalUtil from "../utils/TerminalUtil";
import exibirUsuarios from "../shared/exibirUsuarios";

export default async function consultarUsuarioPorTag() {
    
    try{

        TerminalUtil.titulo("Consultar Usuários por Tag")

        const tag = (await TerminalUtil.campoRequerido("Tag")).trim().toLocaleLowerCase()

        TerminalUtil.linhaEmBranco

        const colecao =  new ColecaoUsuarios()
        const usuarios = await colecao.consultarPorTag(tag)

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