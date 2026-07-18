import { IncomingMessage, ServerResponse } from 'node:http';
import { ConsolaRepository } from '../data/consolaRepository';
import { JuegoRepository } from '../data/juegoRepository';

const consolaRepo = new ConsolaRepository();
const juegoRepo = new JuegoRepository();

const obtenerBody = (req: IncomingMessage): Promise<string> => {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => resolve(body));
        req.on('error', err => reject(err));
    });
};

const enviarRespuesta = (res: ServerResponse, codigo: number, datos: any) => {
    res.writeHead(codigo, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(datos));
};

export const router = async (req: IncomingMessage, res: ServerResponse) => {
    const { url, method } = req;

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    try {
        if (url === '/api/consolas') {
            if (method === 'GET') {
                const lista = await consolaRepo.obtenerTodos();
                return enviarRespuesta(res, 200, lista);
            }

            if (method === 'POST') {
                const body = await obtenerBody(req);
                const nuevaConsola = JSON.parse(body);
                const creada = await consolaRepo.guardar(nuevaConsola);
                return enviarRespuesta(res, 201, creada);
            }
        }

        if (url === '/api/juegos') {
            if (method === 'GET') {
                const lista = await juegoRepo.obtenerTodos();
                return enviarRespuesta(res, 200, lista);
            }

            if (method === 'POST') {
                const body = await obtenerBody(req);
                const nuevoJuego = JSON.parse(body);
                const creado = await juegoRepo.guardar(nuevoJuego);
                return enviarRespuesta(res, 201, creado);
            }
        }

        if (url?.startsWith('/api/juegos/')) {
            const id = parseInt(url.split('/').pop() || '0', 10);

            if (method === 'GET') {
                const juego = await juegoRepo.obtenerPorId(id);
                if (!juego) return enviarRespuesta(res, 404, { error: 'Juego no encontrado' });
                return enviarRespuesta(res, 200, juego);
            }
        }

        return enviarRespuesta(res, 404, { error: 'Ruta no encontrada' });

    } catch (error: any) {
        console.error('Error en el router:', error);
        return enviarRespuesta(res, 500, {
            error: 'Error interno del servidor',
            detalles: error.message
        });
    }
};
