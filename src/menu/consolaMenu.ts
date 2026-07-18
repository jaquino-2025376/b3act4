import { PersistenciaService } from '../services/persistenciaService';
import { rl } from '../utils/readline';
import { Consola } from '../models/consola';

const persistencia = new PersistenciaService();

export async function mostrarMenuConsolas() {
    let regresar = false;

    while (!regresar) {
        console.log('\n--- GESTIÓN DE CONSOLAS (.TS) ---');
        console.log('1. Registrar Consola');
        console.log('2. Listar Consolas');
        console.log('3. Regresar al Menú Principal');

        const opcion = await rl('Seleccione una opción: ');

        switch (opcion) {
            case '1':
                const nomConsola = await rl('Nombre de la consola: ');
                const marca = await rl('Marca: ');

                try {
                    const consolas: Consola[] = await persistencia.leerConsolas();
                    const nuevaConsola: Consola = { id: Date.now(), nombre: nomConsola, marca, disponible: true };
                    consolas.push(nuevaConsola);
                    await persistencia.guardarConsolas(consolas);
                    console.log('¡Consola agregada al archivo de datos con éxito!');
                } catch (e: any) {
                    console.log(`No se pudo guardar: ${e.message}`);
                }
                break;

            case '2':
                console.log('\n--- LISTA DE CONSOLAS ACTUALES ---');
                console.table(await persistencia.leerConsolas());
                break;

            case '3':
                regresar = true;
                break;

            default:
                console.log('Opción incorrecta.');
        }
    }
}
