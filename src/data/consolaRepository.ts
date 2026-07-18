import { PersistenciaService } from '../services/persistenciaService';
import { Consola } from '../models/consola';

export class ConsolaRepository {
    private persistencia = new PersistenciaService();

    async obtenerTodos(): Promise<Consola[]> {
        return await this.persistencia.leerConsolas();
    }

    async obtenerPorId(id: number): Promise<Consola | null> {
        const consolas = await this.persistencia.leerConsolas();
        return consolas.find(c => c.id === id) || null;
    }

    async guardar(nuevaConsola: Consola): Promise<Consola> {
        const consolas = await this.persistencia.leerConsolas();
        consolas.push(nuevaConsola);
        await this.persistencia.guardarConsolas(consolas);
        return nuevaConsola;
    }

    async actualizar(id: number, datosActualizados: Partial<Consola>): Promise<Consola | null> {
        const consolas = await this.persistencia.leerConsolas();
        const indice = consolas.findIndex(c => c.id === id);
        if (indice === -1) return null;

        consolas[indice] = { ...consolas[indice], ...datosActualizados, id };
        await this.persistencia.guardarConsolas(consolas);
        return consolas[indice];
    }

    async eliminar(id: number): Promise<boolean> {
        const consolas = await this.persistencia.leerConsolas();
        const longitudInicial = consolas.length;
        const filtrados = consolas.filter(c => c.id !== id);

        if (filtrados.length === longitudInicial) return false;

        await this.persistencia.guardarConsolas(filtrados);
        return true;
    }
}
