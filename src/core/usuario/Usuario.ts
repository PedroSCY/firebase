import Entidade, { EntidadeProps } from "../shared/Entidade";

export interface UsuarioProps extends EntidadeProps{
    nome?: string
    email?: string
}

export default class Usuario extends Entidade<UsuarioProps> {

    readonly nome: string
    readonly email: string

    constructor(props: UsuarioProps) {
        super(props)
        this.nome = props.nome!
        this.email = props.email!
    }

    clone(props: UsuarioProps) {
        return new Usuario({...this.props, ...props})
    }
}