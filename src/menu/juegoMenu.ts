import { PersistenciaService } from '../services/persistenciaService';
import { rl } from '../utils/readline';
import { Juego } from '../models/juego';

const persistencia = new PersistenciaService();

export async function mostrarMenuJuegos() {
    let regresar = false;

    while (!regresar) {
        console.log('\n--- GESTIÓN DE JUEGOS (.TS) ---');
        console.log('1. Registrar Juego');
        console.log('2. Listar Juegos');
        console.log('3. Regresar al Menú Principal');

        const opcion = await rl('Seleccione una opción: ');

        switch (opcion) {
            case '1':
                const tituloJuego = await rl('Título del juego: ');
                const precio = parseFloat(await rl('Precio: '));
                const stock = parseInt(await rl('Stock: '));

                try {
                    const juegos: Juego[] = await persistencia.leerJuegos();
                    const nuevoJuego: Juego = { id: Date.now(), titulo: tituloJuego, precio, stock };
                    juegos.push(nuevoJuego);
                    await persistencia.guardarJuegos(juegos);
                    console.log('¡Juego agregado al archivo de datos con éxito!');
                } catch (e: any) {
                    console.log(`No se pudo guardar: ${e.message}`);
                }
                break;

            case '2':
                console.log('\n--- LISTA DE JUEGOS ACTUALES ---');
                console.table(await persistencia.leerJuegos());
                break;

            case '3':
                regresar = true;
                break;

            default:
                console.log('Opción incorrecta.');
        }
    }
}
