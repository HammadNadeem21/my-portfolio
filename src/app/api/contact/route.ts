import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
    try {
        const { name, email, message } = await req.json();

        if (!name || !email || !message) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
        }

        const toEmail = process.env.RESEND_EMAIL;
        if (!toEmail) {
            console.error("RESEND_EMAIL environment variable is not set");
            return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
        }

        await resend.emails.send({
            from: "onboarding@resend.dev",
            to: toEmail,
            subject: `New message from ${name}`,
            text: `From: ${name} (${email})\n\n${message}`,
        });

        return NextResponse.json({ message: "Message sent successfully" }, { status: 200 });

    } catch (error) {
        console.error("Contact form error:", error);
        return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
    }
}