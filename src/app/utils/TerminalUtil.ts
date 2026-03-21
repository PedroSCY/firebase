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
        opcional: boolean = false
    ): Promise<string> {
        terminal.yellow(`\n${texto}: `);

        const valor = await terminal.inputField({
            default: valorPadrao,
            cancelable: true,
        }).promise;

        if (valor === undefined) {
            throw new CanceladoError();
        }

        if (valor.trim() || opcional) return valor;

        this.falha("\nO campo não pode ser vazio\n");
        return TerminalUtil.campoRequerido(texto);
    }

    static async opcoes(
        texto: string,
        opcoes: string[],
        type: "col" | "line" | "row" = "col",
    ): Promise<[number, string]> {
        const menus = {
            col: (op: string[]) => terminal.singleColumnMenu(op),
            line:(op: string[]) => terminal.singleLineMenu(op),
            row: (op: string[]) => terminal.singleRowMenu(op),
        };
        terminal.yellow(`\n${texto}`);
        const resposta = await (menus[type] ?? menus.col)(opcoes).promise
        return [resposta.selectedIndex, resposta.selectedText];
    }

    static async confirmacao(texto: string): Promise<boolean> {
        TerminalUtil.advertencia(texto);
        const resposta = await terminal.singleLineMenu(["1. Sim", "2. Não"])
            .promise;
        return resposta.selectedIndex === 0;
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
