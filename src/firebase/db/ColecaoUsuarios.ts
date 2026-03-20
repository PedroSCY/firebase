import RepositorioUsuario from "../../core/usuario/RepositorioUsuario";
import Usuario from "../../core/usuario/Usuario";
import Colecao from "./Colecao";

export default class ColecaoUsuarios implements RepositorioUsuario {
  private readonly COLECAO = "usuarios";
  constructor(
    private colecao: Colecao = new Colecao({
      toFirestore(usuario: Usuario): any {
        return usuario.props
      },
      fromFirestore(snapshot: any): Usuario {
        return new Usuario(snapshot.data())
      },
    }),
  ) {}

  salvar(usuario: Usuario): Promise<void> {
    return this.colecao.salvar(usuario, this.COLECAO, usuario.email);
  }
  
  consultarPorEmail(email: string): Promise<Usuario | null> {
    return this.colecao.consultarPorId(this.COLECAO, email) ?? null;
  }
  
  consultar(): Promise<Usuario[]> {
    return this.colecao.consultar(this.COLECAO);
  }
  
  excluir(usuario: Usuario): Promise<void> {
    return this.colecao.excluir(this.COLECAO, usuario.email);
  }
}
