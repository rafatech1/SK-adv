"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, MessageCircle } from "lucide-react";
import Reveal, { SectionHeading } from "./Reveal";
import { site, whatsappLink } from "@/lib/site";

type FormData = { name: string; email: string; phone: string; message: string };
type Errors = Partial<Record<keyof FormData, string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  if (data.name.trim().length < 3) errors.name = "Informe seu nome completo.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Informe um e-mail válido.";
  if (data.phone.replace(/\D/g, "").length < 10)
    errors.phone = "Informe um telefone com DDD.";
  if (data.message.trim().length < 10)
    errors.message = "Descreva brevemente seu caso (mínimo 10 caracteres).";
  return errors;
}

const inputCls =
  "w-full border-0 border-b border-paper/20 bg-transparent px-0 py-3 text-base text-paper placeholder:text-paper/25 outline-none transition-colors focus:border-paper";
const labelCls = "block text-[11px] uppercase tracking-[0.22em] text-muted";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-[#e8a39a]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [data, setData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function set<K extends keyof FormData>(key: K, value: string) {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    const msg = `Olá! Meu nome é ${data.name}.\n\n${data.message}\n\nContatos: ${data.phone} | ${data.email}`;
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const info = [
    {
      label: "WhatsApp / Telefone",
      value: site.phone,
      href: `tel:+${site.phoneRaw}`,
    },
    { label: "E-mail", value: site.email, href: `mailto:${site.email}` },
    { label: "Endereço", value: site.address },
    {
      label: "Atendimento",
      value: "Seg. a sex., 9h às 18h · Urgências criminais 24h",
    },
  ];

  return (
    <section
      id="contato"
      className="relative border-t border-paper/10 bg-graphite py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <SectionHeading
          index="08"
          eyebrow="Contato"
          title="Fale agora"
          italic="com a advogada."
          subtitle="Dê o primeiro passo para resolver sua questão jurídica. Atendimento presencial e online em todo o Brasil."
        />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Form */}
          <Reveal>
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[380px] flex-col justify-center gap-4"
              >
                <h3 className="font-display text-5xl uppercase text-paper">
                  Mensagem preparada.
                </h3>
                <p className="max-w-sm text-paper/60">
                  Sua mensagem foi aberta no WhatsApp. É só enviar e
                  retornaremos o mais breve possível.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="self-start font-serif text-lg italic text-paper underline underline-offset-4"
                >
                  Enviar outra mensagem
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="flex flex-col gap-8"
              >
                <h3 className="font-serif text-3xl italic text-paper">
                  Conte-nos sobre o seu caso
                </h3>
                <Field id="name" label="Nome completo" error={errors.name}>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Seu nome"
                    value={data.name}
                    onChange={(e) => set("name", e.target.value)}
                    aria-invalid={!!errors.name}
                    className={inputCls}
                  />
                </Field>
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field id="email" label="E-mail" error={errors.email}>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="voce@email.com"
                      value={data.email}
                      onChange={(e) => set("email", e.target.value)}
                      aria-invalid={!!errors.email}
                      className={inputCls}
                    />
                  </Field>
                  <Field
                    id="phone"
                    label="Telefone / WhatsApp"
                    error={errors.phone}
                  >
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(11) 99999-9999"
                      value={data.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      aria-invalid={!!errors.phone}
                      className={inputCls}
                    />
                  </Field>
                </div>
                <Field
                  id="message"
                  label="Descreva brevemente seu caso"
                  error={errors.message}
                >
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Ex.: Preciso de orientação sobre..."
                    value={data.message}
                    onChange={(e) => set("message", e.target.value)}
                    aria-invalid={!!errors.message}
                    className={`${inputCls} resize-none`}
                  />
                </Field>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="btn-primary px-7 py-4 text-sm"
                  >
                    Enviar pelo WhatsApp
                    <ChevronRight size={16} aria-hidden />
                  </button>
                </div>
                <p className="text-xs leading-relaxed text-paper/35">
                  Ao enviar, você concorda com o tratamento dos seus dados nos
                  termos da nossa Política de Privacidade e da LGPD. Suas
                  informações são protegidas por sigilo profissional.
                </p>
              </form>
            )}
          </Reveal>

          {/* Info + map */}
          <div>
            <Reveal>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group mb-10 flex items-center justify-between border border-paper/20 px-6 py-5 transition-colors hover:bg-paper hover:text-ink"
              >
                <span className="flex items-center gap-3 font-display text-2xl uppercase tracking-wide">
                  <MessageCircle size={22} aria-hidden />
                  Falar no WhatsApp agora
                </span>
                <ChevronRight
                  size={20}
                  aria-hidden
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </Reveal>
            <dl className="border-t border-paper/15">
              {info.map((i, n) => (
                <Reveal
                  key={i.label}
                  delay={n * 0.06}
                  className="grid gap-1 border-b border-paper/15 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6"
                >
                  <dt className={labelCls}>{i.label}</dt>
                  <dd className="break-words text-paper/80">
                    {i.href ? (
                      <a
                        href={i.href}
                        className="hover:text-paper hover:underline"
                      >
                        {i.value}
                      </a>
                    ) : (
                      i.value
                    )}
                  </dd>
                </Reveal>
              ))}
            </dl>
            <Reveal
              delay={0.2}
              className="mt-8 overflow-hidden border border-paper/10"
            >
              <iframe
                src={site.mapsEmbed}
                title="Localização do escritório no Google Maps"
                width="100%"
                height="260"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full grayscale invert-[0.92] contrast-[0.9]"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
