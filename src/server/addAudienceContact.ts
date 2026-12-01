import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";
import { z } from "zod";
import { verifyTurnstile } from "@/server/verifyTurnstile";

const capitalize = (word: string) =>
  word.charAt(0).toLocaleUpperCase("pt-BR") + word.slice(1).toLocaleLowerCase("pt-BR");

const normalizeName = (name: string) => name.trim().split(/\s+/).map(capitalize).join(" ");

// Evento da Resend que dispara o e-mail da lista de espera (sem promessa de teste gratuito).
// PLACEHOLDER: troque pelo nome do evento do novo e-mail quando ele existir na Resend.
const WAITLIST_EVENT = "4196a309-c72d-446b-8a7a-2fa503380792";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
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

    const { error } = await resend.contacts.create({
      audienceId,
      email: data.email,
      firstName,
      lastName,
      unsubscribed: false,
    });

    if (error) throw new Error(error.message);

    // Falha no e-mail de boas-vindas não deve derrubar o cadastro.
    if (isNewContact) {
      try {
        const { error: eventError } = await resend.events.send({
          event: WAITLIST_EVENT,
          email: data.email,
        });
        if (eventError) throw new Error(eventError.message);
      } catch (err) {
        console.error("Falha ao disparar boas-vindas via Resend", { email: data.email, err });
      }
    }

    return { ok: true };
  });
