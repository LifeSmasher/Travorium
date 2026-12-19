import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Le nom doit contenir au moins 2 caractères." })
    .max(100, { message: "Le nom ne doit pas dépasser 100 caractères." }),
  email: z
    .string()
    .trim()
    .email({ message: "Veuillez saisir une adresse email valide." })
    .max(255, { message: "L'email ne doit pas dépasser 255 caractères." }),
  phone: z
    .string()
    .trim()
    .max(50, { message: "Le téléphone ne doit pas dépasser 50 caractères." })
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .max(1000, { message: "Le message ne doit pas dépasser 1000 caractères." })
    .optional()
    .or(z.literal("")),
});

export const submitContact = createServerFn({ method: "POST" })
  .validator((data) => contactSchema.parse(data))


  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: inserted, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        message: data.message || null,
      })
      .select("id")
      .single();

    if (error) {
      console.error("Error saving contact submission:", error);
      throw new Error(
        "Une erreur est survenue lors de l'envoi du formulaire. Veuillez réessayer."
      );
    }

    // Notification Telegram (ne bloque jamais la soumission du visiteur)
    try {
      const lovableKey = process.env["LOVABLE_API_KEY"];
      const telegramKey = process.env["TELEGRAM_API_KEY"];
      const chatId = process.env["TELEGRAM_CHAT_ID"];

      if (!lovableKey || !telegramKey || !chatId) {
        console.error(
          "Telegram notification skipped: missing configuration",
          {
            hasLovableKey: Boolean(lovableKey),
            hasTelegramKey: Boolean(telegramKey),
            hasChatId: Boolean(chatId),
          }
        );
      } else {
        const lines = [
          "🔔 <b>Nouvelle demande d'appel</b>",
          "",
          `👤 <b>Nom :</b> ${data.name}`,
          `✉️ <b>Email :</b> ${data.email}`,
          data.phone ? `📞 <b>Téléphone :</b> ${data.phone}` : null,
          data.message ? `💬 <b>Message :</b> ${data.message}` : null,
        ].filter(Boolean);

        const res = await fetch(
          "https://connector-gateway.lovable.dev/telegram/sendMessage",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${lovableKey}`,
              "X-Connection-Api-Key": telegramKey,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              chat_id: chatId,
              text: lines.join("\n"),
              parse_mode: "HTML",
            }),
          }
        );

        if (!res.ok) {
          console.error(
            `Telegram notification failed [${res.status}]: ${await res.text()}`
          );
        }
      }
    } catch (notifyError) {
      console.error("Error sending Telegram notification:", notifyError);
    }

    return { success: true };
  });
