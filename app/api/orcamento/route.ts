import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { z } from "zod"

const quoteSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(8).max(30),
  eventType: z.string().trim().min(1).max(60),
  message: z.string().trim().min(5).max(3000),
})

const recipient = "Marciafestascruzeirodosul@hotmail.com"

export async function POST(request: Request) {
  try {
    const parsed = quoteSchema.safeParse(await request.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "Confira os dados preenchidos e tente novamente." }, { status: 400 })
    }

    const { SMTP_USER, SMTP_PASSWORD } = process.env
    if (!SMTP_USER || !SMTP_PASSWORD) {
      console.error("[v0] Credenciais SMTP não configuradas")
      return NextResponse.json({ error: "O envio de e-mail está temporariamente indisponível." }, { status: 503 })
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? "smtp-mail.outlook.com",
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: false,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    })

    const { name, email, phone, eventType, message } = parsed.data
    await transporter.sendMail({
      from: SMTP_USER,
      to: recipient,
      replyTo: email,
      subject: `Novo orçamento de ${name} — ${eventType}`,
      text: `Nome: ${name}\nE-mail: ${email}\nTelefone: ${phone}\nTipo de evento: ${eventType}\n\nMensagem:\n${message}`,
      html: `<h2>Novo pedido de orçamento</h2><p><strong>Nome:</strong> ${name}</p><p><strong>E-mail:</strong> ${email}</p><p><strong>Telefone:</strong> ${phone}</p><p><strong>Tipo de evento:</strong> ${eventType}</p><p><strong>Mensagem:</strong><br />${message.replace(/\n/g, "<br />")}</p>`,
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("[v0] Erro ao enviar orçamento:", error)
    return NextResponse.json({ error: "Não foi possível enviar sua mensagem agora." }, { status: 500 })
  }
}
