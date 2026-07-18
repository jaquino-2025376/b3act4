import { rl } from '../utils/readline';
import { mostrarMenuJuegos } from './juegoMenu';
import { mostrarMenuConsolas } from './consolaMenu';

export async function mostrarMenu() {
    let salir = false;

    while (!salir) {
        console.log('\n================================================================');
        console.log('   SISTEMA DE GESTIÓN DE JUEGOS Y CONSOLAS');
        console.log('============================================================');
        console.log('1. Ir al Menú de Juegos');
        console.log('2. Ir al Menú de Consolas');
        console.log('3. Salir de la Aplicación');
        console.log('======================================');

        const opcion = await rl('Seleccione una opción: ');

        switch (opcion) {
            case '1':
                await mostrarMenuJuegos();
                break;

            case '2':
                await mostrarMenuConsolas();
                break;

            case '3':
                console.log('Cerrando el sistema central...');
                process.exit(0);
                break;

            default:
                console.log('Opción incorrecta.');
        }
    }
}
