import "dotenv/config";
import {betterAuth} from "better-auth";
import {Pool} from "pg";
import {enviarCorreo} from "./email.js";

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
})

export const auth = betterAuth({
    database: pool,

    trustedOrigins: ["https://devboard.antenehrocha.xyz"],

    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET
        },
        github: {
            clientId: process.env.GITHUB_CLIENT_ID,
            clientSecret: process.env.GITHUB_CLIENT_SECRET,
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
        requireEmailVerification: true,

        sendResetPassword: async ({user, url}) => {
            enviarCorreo(user.email, "Recupera tu contraseña de DevBoard", `<h1>Restablecer contraseña de DevBoard</h1>
             <p>Por favor, continue para restablecer su contraseña</p>
             <a href="${url}">Restablecer contraseña</a>`);
}
    }
})