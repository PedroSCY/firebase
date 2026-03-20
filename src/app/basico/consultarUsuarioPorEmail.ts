import ColecaoUsuarios from "../../firebase/db/ColecaoUsuarios";
import exibirUsuario from "../shared/exibirUsuario";
import CanceladoError from "../utils/CanceladoError";
import TerminalUtil from "../utils/TerminalUtil";

export default async function consultarUsuarioPorEmail() {
    
  try {

    TerminalUtil.titulo("Consultar Usuário por Email");
    const email = await TerminalUtil.campoRequerido("Email");
    const colecao = new ColecaoUsuarios()
    const usuario =  await colecao.consultarPorEmail(email)

    exibirUsuario(usuario)

    await TerminalUtil.esperarEnter();

  } catch (e) {
    if (e instanceof CanceladoError) {
      await TerminalUtil.cancelado();
    } else {
      throw e;
    }
  }
}
