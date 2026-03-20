import Usuario from "./Usuario";

export default interface RepositorioUsuario {
    salvar(usuario: Usuario): Promise<void> 

    consultar(): Promise<Usuario[]>

    consultarPorEmail(email: string): Promise<Usuario | null>

    excluir(usuario: Usuario): Promise<void>
    
}