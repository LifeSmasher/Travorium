import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useServerFn } from "@tanstack/react-start";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";

const formSchema = z.object({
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
    .optional(),
  message: z
    .string()
    .trim()
    .max(1000, { message: "Le message ne doit pas dépasser 1000 caractères." })
    .optional(),
});

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Planifier un appel découverte — Travorium" },
      {
        name: "description",
        content:
          "Laissez vos coordonnées et je vous contacterai pour vous proposer un créneau de rendez-vous.",
      },
      {
        property: "og:title",
        content: "Planifier un appel découverte — Travorium",
      },
      {
        property: "og:description",
        content:
          "Laissez vos coordonnées et je vous contacterai pour vous proposer un créneau de rendez-vous.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const submitContactFn = useServerFn(submitContact);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    await submitContactFn({ data: values });
    setSubmitted(true);
  }

  if (submitted) {

    return (
      <div className="min-h-screen bg-sand flex flex-col items-center justify-center px-8 text-center">
        <div className="max-w-md">
          <h1 className="font-serif text-3xl md:text-4xl text-ocean mb-4">
            Merci pour votre message
          </h1>
          <p className="text-ocean/70 mb-8 leading-relaxed">
            Je vais prendre attache avec vous très prochainement pour vous
            envoyer un lien de réservation et vous permettre de choisir le
            créneau qui vous convient.
          </p>
          <Link
            to="/"
            className="inline-block px-10 py-4 bg-ocean text-white uppercase tracking-widest text-xs font-bold hover:bg-ocean/90 transition-all"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand py-20 md:py-24 px-8">
      <div className="max-w-xl mx-auto">
        <Link
          to="/"
          className="text-ocean/60 hover:text-ocean text-xs uppercase tracking-widest mb-8 inline-block transition-colors"
        >
          ← Retour à l'accueil
        </Link>
        <h1 className="font-serif text-4xl md:text-5xl text-ocean mb-4 leading-tight">
          Planifier un appel découverte
        </h1>
        <p className="text-ocean/70 mb-10 leading-relaxed">
          Laissez-moi vos coordonnées. Je vous contacterai personnellement pour
          vous envoyer un lien de réservation afin que vous puissiez choisir le
          créneau qui vous convient le mieux.
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nom</FormLabel>
                  <FormControl>
                    <Input placeholder="Votre nom" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="votre@email.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Téléphone</FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      placeholder="Votre numéro (optionnel)"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Vos questions ou préférences de créneau (optionnel)"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full py-6 bg-ocean text-white uppercase tracking-widest text-xs font-bold hover:bg-ocean/90 transition-all"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting
                ? "Envoi en cours..."
                : "Envoyer ma demande"}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
