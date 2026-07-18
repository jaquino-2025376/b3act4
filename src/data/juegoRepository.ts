import { PersistenciaService } from '../services/persistenciaService.js';
import { Juego } from '../models/juego.js';

export class JuegoRepository {
    private persistencia = new PersistenciaService();

    async obtenerTodos(): Promise<Juego[]> {
        return await this.persistencia.leerJuegos();
    }

    async obtenerPorId(id: number): Promise<Juego | null> {
        const juegos = await this.persistencia.leerJuegos();
        return juegos.find(j => j.id === id) || null;
    }

    async guardar(nuevoJuego: Juego): Promise<Juego> {
        const juegos = await this.persistencia.leerJuegos();
        juegos.push(nuevoJuego);
        await this.persistencia.guardarJuegos(juegos);
        return nuevoJuego;
    }

    async actualizar(id: number, datosActualizados: Partial<Juego>): Promise<Juego | null> {
        const juegos = await this.persistencia.leerJuegos();
        const indice = juegos.findIndex(j => j.id === id);
        if (indice === -1) return null;

        juegos[indice] = { ...juegos[indice], ...datosActualizados, id };
        await this.persistencia.guardarJuegos(juegos);
        return juegos[indice];
    }

    async eliminar(id: number): Promise<boolean> {
        const juegos = await this.persistencia.leerJuegos();
        const longitudInicial = juegos.length;
        const filtrados = juegos.filter(j => j.id !== id);

        if (filtrados.length === longitudInicial) return false;

        await this.persistencia.guardarJuegos(filtrados);
        return true;
    }
}
