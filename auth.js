import "dotenv/config";
import {betterAuth} from "better-auth";
import {Pool} from "pg";
import {enviarCorreo} from "./email.js";

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
})

export const auth = betterAuth({
    database: pool,

    trustedOrigins: ["http://localhost:4200"],

    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET
        }
    },

    emailVerification: {
        sendOnSignUp: true,
        sendOnSignIn: true,
        autoSignInAfterVerification: false,

        sendVerificationEmail: async ({user, url}) => {
            console.log("Better Auth ha iniciado la verificación");

            await enviarCorreo(
                user.email,
                "Verifica tu cuenta de DevBoard",
                `<h1>Bienvenido a DevBoard</h1>
             <p>Verifica tu dirección de correo electrónico.</p>
             <a href="${url}">Verificar mi cuenta</a>`
            );

            console.log("Resend ha aceptado el envío");
        }
    },

    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true
    }
})