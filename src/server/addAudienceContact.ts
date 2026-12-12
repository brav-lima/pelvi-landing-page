import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";
import { z } from "zod";
import { verifyTurnstile } from "@/server/verifyTurnstile";

const capitalize = (word: string) =>
  word.charAt(0).toLocaleUpperCase("pt-BR") + word.slice(1).toLocaleLowerCase("pt-BR");

const normalizeName = (name: string) => name.trim().split(/\s+/).map(capitalize).join(" ");

// Template da Resend enviado a quem demonstra interesse ("Beta - Boas-vindas (interessados)").
// Remetente, assunto e reply-to vêm do próprio template; a única variável é first_name.
const WELCOME_TEMPLATE_ID = "ac1207ac-1759-4894-bf7d-b123c7b3782a";

// Celular brasileiro com DDD (10 ou 11 dígitos), com ou sem +55. Guardamos só dígitos, com o 55.
const whatsappSchema = z
  .string()
  .trim()
  .max(30)
  .transform((v) => v.replace(/\D/g, ""))
  .transform((d) => (d.length >= 12 && d.startsWith("55") ? d.slice(2) : d))
  .refine((d) => /^[1-9]{2}9?\d{8}$/.test(d), "Informe um WhatsApp com DDD, como (48) 99999-9999.")
  .transform((d) => `55${d}`);

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  whatsapp: whatsappSchema,
  captchaToken: z.string().min(1),
});

export const addAudienceContact = createServerFn({ method: "POST" })
  .inputValidator(schema)
  .handler(async ({ data }) => {
    const apiKey = process.env.RESEND_API_KEY;
    const audienceId = process.env.RESEND_AUDIENCE_ID;
    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;

    if (!apiKey || !audienceId || !turnstileSecret) {
      throw new Error("Configuração de servidor ausente.");
    }

    if (!(await verifyTurnstile(data.captchaToken, turnstileSecret))) {
      throw new Error("Não foi possível validar o captcha. Tente de novo.");
    }

    const resend = new Resend(apiKey);

    const [firstName, ...rest] = normalizeName(data.name).split(" ");
    const lastName = rest.join(" ") || undefined;

    // Cada evento gera um e-mail novo: só dispara para contatos que ainda não existem.
    const existing = await resend.contacts.get({ audienceId, email: data.email });
    const isNewContact = !!existing.error && existing.error.name === "not_found";
    const alreadyExists = !existing.error;

    // Exige a propriedade de contato "whatsapp" (tipo string) criada na Resend.
    const properties = { whatsapp: data.whatsapp };

    // O create não atualiza um contato que já existe (ex.: entrou antes da propriedade
    // "whatsapp"), então nesse caso atualizamos explicitamente.
    const { error } = alreadyExists
      ? await resend.contacts.update({
          audienceId,
          email: data.email,
          firstName,
          lastName: lastName ?? null,
          unsubscribed: false,
          properties,
        })
      : await resend.contacts.create({
          audienceId,
          email: data.email,
          firstName,
          lastName,
          unsubscribed: false,
          properties,
        });

    if (error) throw new Error(error.message);

    // Falha no e-mail de boas-vindas não deve derrubar o cadastro.
    if (isNewContact) {
      try {
        const { error: sendError } = await resend.emails.send({
          to: data.email,
          template: { id: WELCOME_TEMPLATE_ID, variables: { first_name: firstName } },
        });
        if (sendError) throw new Error(sendError.message);
      } catch (err) {
        console.error("Falha ao disparar boas-vindas via Resend", { email: data.email, err });
      }
    }

    return { ok: true };
  });
