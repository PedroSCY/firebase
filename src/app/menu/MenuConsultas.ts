import { terminal } from "terminal-kit";
import TerminalUtil from "../utils/TerminalUtil";
import consultarUsuarioPorNome from "../consultas/consultarUsuariosPorNome";
import consultarUsuarioPorData from "../consultas/consultarUsuariosPorData";
import consultarUsuarioPorTag from "../consultas/consultarUsuariosPorTag";

export async function menuConsultas() {
    TerminalUtil.titulo("Consultas");

    const resposta = await terminal.singleColumnMenu([
        "1. Consultar o Usuário por nome",
        "2. Consultar o Usuário por data",
        "3. Consultar o Usuário por tag",
        "Voltar"
    ]).promise
    
    switch(resposta.selectedIndex) {
        case 0: await consultarUsuarioPorNome(); break;
        case 1: await consultarUsuarioPorData(); break;
        case 2: await consultarUsuarioPorTag(); break;
        default: return
    }

    await menuConsultas()

}