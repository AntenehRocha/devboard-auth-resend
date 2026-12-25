import {Resend} from "resend";
import "dotenv/config";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function enviarCorreo(destinatario, asunto, contenido) {
    const {data, error} = await resend.emails.send({
        to: destinatario,
        from: process.env.EMAIL_FROM,
        subject: asunto,
        html: contenido,
    })

    console.log("Respuesta de Resend:", data, error);

    if (error) {
        throw error;
    } else {
        return data;
    }
}