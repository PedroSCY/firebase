import { terminal } from "terminal-kit";
import CanceladoError from "./CanceladoError";

export default class TerminalUtil {
    static titulo(titulo: string) {
        terminal.clear("\n");
        terminal.magenta(`${titulo}\n`);
        terminal.magenta(`${"-".repeat(titulo.length)}\n`);
    }

    static async campoRequerido(
        texto: string,
        valorPadrao: string = "",
    ): Promise<string> {
        terminal.yellow(`\n${texto}: `);

        const valor = await terminal.inputField({
            default: valorPadrao,
            cancelable: true,
        }).promise;

        if (valor === undefined) {
            throw new CanceladoError();
        }

        if (valor.trim()) return valor;

        this.falha("\nO campo não pode ser vazio\n");
        return TerminalUtil.campoRequerido(texto);
    }

    static async confirmacao(texto: string): Promise<boolean> {
        TerminalUtil.advertencia(texto)
        const resposta = await terminal.singleLineMenu(["1. Sim", "2. Não"]).promise
        return resposta.selectedIndex === 0
    }

    static async esperarEnter(): Promise<void> {
        terminal.white("\nPressione ENTER para continuar...");
        await terminal.inputField({ echo: false }).promise;
    }

    static async cancelado(ms: number = 0) {
        this.falha("Operação cancelada pelo usuário");
        await this.esperarMS(ms);
    }

    static async esperarMS(ms: number) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    static mensagem(texto: string, novaLinha: boolean = true) {
        terminal.white(`${novaLinha ? "\n" : ""}${texto}`);
    }
    static sucesso(texto: string, novaLinha: boolean = true) {
        terminal.green(`${novaLinha ? "\n" : ""}${texto}`);
    }
    static info(texto: string, novaLinha: boolean = true) {
        terminal.cyan(`${novaLinha ? "\n" : ""}${texto}`);
    }
    static advertencia(texto: string, novaLinha: boolean = true) {
        terminal.yellow(`${novaLinha ? "\n" : ""}${texto}`);
    }
    static falha(texto: string, novaLinha: boolean = true) {
        terminal.red(`${novaLinha ? "\n" : ""}${texto}`);
    }
    static linhaEmBranco() {
        terminal.white(`\n`);
    }
}
