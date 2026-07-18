import { writeFile, readFile } from 'fs/promises';
import { join } from 'path';

export class PersistenciaService {
    private rutaJuegos = join(process.cwd(), 'src/data/juegos.json');
    private rutaConsolas = join(process.cwd(), 'src/data/consolas.json');

    async guardarJuegos(datos: any[]): Promise<void> {
        try {
            for (const j of datos) {
                if (!j.id || !j.titulo || j.precio <= 0 || j.stock < 0) {
                    throw new Error(`Datos inválidos en el juego: ${j.titulo || 'Sin título'}`);
                }
            }
            const contenidoJSON = JSON.stringify(datos, null, 2);
            await writeFile(this.rutaJuegos, contenidoJSON, 'utf-8');
        } catch (error: any) {
            console.error(`[Error Escritura Juegos]: ${error.message}`);
            throw error;
        }
    }

    async leerJuegos(): Promise<any[]> {
        try {
            const contenido = await readFile(this.rutaJuegos, 'utf-8');
            return contenido.trim() ? JSON.parse(contenido) : [];
        } catch (error: any) {
            if (error.code === 'ENOENT') {
                await this.guardarJuegos([]);
                return [];
            }
            console.error(`[Error Lectura Juegos]: ${error.message}`);
            return [];
        }
    }

    async guardarConsolas(datos: any[]): Promise<void> {
        try {
            for (const c of datos) {
                if (!c.id || !c.nombre || !c.marca) {
                    throw new Error(`Datos inválidos en la consola: ${c.nombre || 'Sin nombre'}`);
                }
            }
            const contenidoJSON = JSON.stringify(datos, null, 2);
            await writeFile(this.rutaConsolas, contenidoJSON, 'utf-8');
        } catch (error: any) {
            console.error(`[Error Escritura Consolas]: ${error.message}`);
            throw error;
        }
    }

    async leerConsolas(): Promise<any[]> {
        try {
            const contenido = await readFile(this.rutaConsolas, 'utf-8');
            return contenido.trim() ? JSON.parse(contenido) : [];
        } catch (error: any) {
            if (error.code === 'ENOENT') {
                await this.guardarConsolas([]);
                return [];
            }
            console.error(`[Error Lectura Consolas]: ${error.message}`);
            return [];
        }
    }
}
