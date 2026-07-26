import { EmailTemplate } from "@/components/email-template";
import { GiConsoleController } from "react-icons/gi";
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {

    const { fname, lname, email, message } = await request.json();

    try {
        const { data, error } = await resend.emails.send({
            from: 'Thomas Pearson <contact@tpearson707.dev>',
            to: ['pearsonthomas0@gmail.com'],
            subject: `Portfolio contact from ${fname}  ${lname}`,
            react: EmailTemplate({ email, message}),
        });

        if (error) {
            console.log("Resend error", error);
            return Response.json({ error }, { status: 500 });
        }

        return Response.json(data);
    } catch (error) {
        console.log("Resend error", error);
        return Response.json({ error }, { status: 500 });
    }
}