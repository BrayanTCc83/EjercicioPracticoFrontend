import "dotenv/config";
import cors from 'cors';
import express from 'express';
import cardRouter from "./routes/card-routes";

const app = express();
const PORT = process.env.PORT || null;
const ALLOWED_ORIGINS = process.env.ALLOWED_ORIGINS?.split?.(',')?.map( origin => origin.trim() ) ?? [];

if(!PORT) {
    throw new Error("NO HAY UN PUERTO CONFIGURADO");
}

if(!ALLOWED_ORIGINS.length) {
    throw new Error("NO HAY ORIGENES PERMITIDOS");
}

app.use(cors({
    credentials: false,
    methods: [ 'GET', 'POST', 'PATCH', 'HEADERS', 'OPTIONS' ],
    origin: ALLOWED_ORIGINS
}));
app.use(express.json());

app.use('/api/cards', cardRouter);

app.use('/api', (_, res) => {
    res.status(200).json({
        message: 'Activo',
    });
});

app.listen(PORT, (error) => {
    if(error) {
        throw error;
    }
    console.log(`Escuchando en puerto ${PORT}`);
});