import { createServer } from 'node:http';
import { router } from './router';
 
const PORT = process.env.PORT || 3000;
 
const server = createServer(async (req, res) => {
    await router(req, res);
});
 
server.listen(PORT, () => {
    console.log(`\x1b[32m[Servidor API]: Servidor HTTP inicializado con éxito.\x1b[0m`);
    console.log(`\x1b[36m[Servidor API]: Escuchando peticiones en http://localhost:${PORT}\x1b[0m`);
});