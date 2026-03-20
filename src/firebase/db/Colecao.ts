import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, getFirestore, setDoc } from "firebase/firestore";
import app from "../config/app";
import Conversor from "./Conversor";

export default class Colecao {

    constructor(
        private conversor: Conversor,
        private db = getFirestore(app)
    ) {}

    async salvar(entidade: any, caminho: string, id?:string): Promise<void> {
        const colRef = collection(this.db, caminho).withConverter(this.conversor)
        const docRef = doc(colRef, id ?? entidade.id)
        await setDoc(docRef, entidade)
    }

    async consultarPorId(caminho: string, id: string): Promise<any> {
        if(!id) return null
        const docRef = doc(this.db, caminho, id).withConverter(this.conversor)
        const resultado = await getDoc(docRef)
        return resultado.data()
    }

    async consultar(caminho: string): Promise<any[]> {
        const colRef = collection(this.db, caminho).withConverter(this.conversor)
        const resultado = await getDocs(colRef)
        return resultado.docs.map(doc => doc.data())
    }

    excluir(caminho: string, id: string){
        const docRef = doc(this.db, caminho, id)
        return deleteDoc(docRef)
    }

}