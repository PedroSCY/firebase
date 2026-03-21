import Usuario from "./Usuario";

export default interface RepositorioUsuario {
    salvar(usuario: Usuario): Promise<void> 
    consultar(): Promise<Usuario[]>
    excluir(usuario: Usuario): Promise<void>
    consultarPorEmail(email: string): Promise<Usuario | null>
    consultarPorNome(nome: string): Promise<Usuario[]>
    consultarPorAnoMesCadastro(ano: number, mes: number): Promise<Usuario[]>
    consultarPorTag(tag: string): Promise<Usuario[]>
}