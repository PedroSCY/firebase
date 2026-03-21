import ColecaoUsuarios from "../../firebase/db/ColecaoUsuarios";
import exibirUsuarios from "../shared/exibirUsuarios";
import CanceladoError from "../utils/CanceladoError";
import TerminalUtil from "../utils/TerminalUtil";

export default async function consultarUsuarioPorData() {
    
    try{

        TerminalUtil.titulo("Consultar Usuários por Data")

        const [_, ano] = await TerminalUtil.opcoes("Selecionar o ano: ", ["2024","2025","2026"],"line")
        const [mes] = await TerminalUtil.opcoes("Selecionar o mês: ", ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],"line")

        TerminalUtil.linhaEmBranco

        const colecao =  new ColecaoUsuarios()
        const usuarios = await colecao.consultarPorAnoMesCadastro(+ano, mes + 1)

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