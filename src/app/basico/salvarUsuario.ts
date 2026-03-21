import Usuario from "../../core/usuario/Usuario";
import ColecaoUsuarios from "../../firebase/db/ColecaoUsuarios";
import CanceladoError from "../utils/CanceladoError";
import TerminalUtil from "../utils/TerminalUtil";

export async function salvarUsuario() {

    try {
        TerminalUtil.titulo("Salvar Usuario")
        
        const nome = (await TerminalUtil.campoRequerido("Nome"))
        const email = await TerminalUtil.campoRequerido("Email")
        const tagsBrutas = await TerminalUtil.campoRequerido("Tags [,]","", true)
        const tags = tagsBrutas.split(",")

        const usuario = new Usuario({nome: nome, email: email, tags: tags})
        await new ColecaoUsuarios().salvar(usuario)
        TerminalUtil.sucesso("Usuário foi salvo com sucesso!")
        
        await TerminalUtil.esperarEnter()

    
    }catch(e) {
        if(e instanceof CanceladoError) {
            await TerminalUtil.cancelado()
        } else {
            throw e
        }
    }
}
