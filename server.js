import express from 'express';
import cors from 'cors';
import {toNodeHandler} from "better-auth/node";
import {auth} from "./auth.js";
import "dotenv/config"

const app = express();
app.use(cors({
    origin: "https://devboard.antenehrocha.xyz",
    credentials: true
}));

app.all('/api/auth/*splat', toNodeHandler(auth));

app.use(express.json());

app.listen(process.env.PORT, () => {
    console.log(`El servidor esta escuchando el puerto ${process.env.PORT}`);
});

