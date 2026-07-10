"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
} from "lucide-react";
import Reveal, { SectionHeading } from "./Reveal";
import { site, whatsappLink } from "@/lib/site";

type FormData = { name: string; email: string; phone: string; message: string };
type Errors = Partial<Record<keyof FormData, string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  if (data.name.trim().length < 3) {
    errors.name = "Informe seu nome completo.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Informe um e-mail válido.";
  }
  if (data.phone.replace(/\D/g, "").length < 10) {
    errors.phone = "Informe um telefone com DDD.";
  }
  if (data.message.trim().length < 10) {
    errors.message = "Descreva brevemente seu caso (mínimo 10 caracteres).";
  }
  return errors;
}

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-accent/70 focus:bg-white/8";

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

  return (
    <section id="contato" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-[180px]"
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Contato"
          title="Converse Agora com uma Advogada"
          subtitle="Dê o primeiro passo para resolver sua questão jurídica. Atendimento presencial e online em todo o Brasil."
        />

        <Reveal className="mx-auto mb-14 flex max-w-xl justify-center">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-8 py-5 text-lg font-bold text-white shadow-premium transition-all hover:scale-[1.02] hover:brightness-110 active:scale-95"
          >
            <MessageCircle size={26} aria-hidden />
            Falar no WhatsApp Agora
          </a>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Form */}
          <Reveal className="glass rounded-3xl p-7 shadow-premium md:p-9">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full min-h-[380px] flex-col items-center justify-center gap-4 text-center"
              >
                <CheckCircle2 size={56} className="text-accent" aria-hidden />
                <h3 className="font-display text-2xl font-bold text-white">
                  Mensagem preparada!
                </h3>
                <p className="max-w-sm text-white/60">
                  Sua mensagem foi aberta no WhatsApp. É só enviar e
                  retornaremos o mais breve possível.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-2 text-sm font-semibold text-accent hover:underline"
                >
                  Enviar outra mensagem
                </button>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                <h3 className="font-display text-xl font-bold text-white">
                  Conte-nos sobre o seu caso
                </h3>
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-white/70">
                    Nome completo
                  </label>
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
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-accent">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-white/70">
                      E-mail
                    </label>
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
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-accent">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-white/70">
                      Telefone / WhatsApp
                    </label>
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
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-accent">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-white/70">
                    Descreva brevemente seu caso
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Ex.: Preciso de orientação sobre..."
                    value={data.message}
                    onChange={(e) => set("message", e.target.value)}
                    aria-invalid={!!errors.message}
                    className={`${inputCls} resize-none`}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-accent">
                      {errors.message}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="btn-metal inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-semibold shadow-glow hover:scale-[1.02] active:scale-95"
                >
                  <Send size={18} aria-hidden />
                  Enviar pelo WhatsApp
                </button>
                <p className="text-xs leading-relaxed text-white/35">
                  Ao enviar, você concorda com o tratamento dos seus dados nos
                  termos da nossa Política de Privacidade e da LGPD. Suas
                  informações são protegidas por sigilo profissional.
                </p>
              </form>
            )}
          </Reveal>

          {/* Info + map */}
          <div className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Reveal delay={0.1} className="glass rounded-2xl p-6">
                <Phone size={22} className="mb-3 text-accent" aria-hidden />
                <p className="text-sm font-semibold text-white">Telefone</p>
                <a
                  href={`tel:+${site.phoneRaw}`}
                  className="mt-1 block text-sm text-white/60 hover:text-accent"
                >
                  {site.phone}
                </a>
              </Reveal>
              <Reveal delay={0.16} className="glass rounded-2xl p-6">
                <Mail size={22} className="mb-3 text-accent" aria-hidden />
                <p className="text-sm font-semibold text-white">E-mail</p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-1 block break-all text-sm text-white/60 hover:text-accent"
                >
                  {site.email}
                </a>
              </Reveal>
            </div>
            <Reveal delay={0.2} className="glass rounded-2xl p-6">
              <MapPin size={22} className="mb-3 text-accent" aria-hidden />
              <p className="text-sm font-semibold text-white">Endereço</p>
              <p className="mt-1 text-sm text-white/60">{site.address}</p>
            </Reveal>
            <Reveal delay={0.25} className="overflow-hidden rounded-2xl border border-white/10 shadow-premium">
              <iframe
                src={site.mapsEmbed}
                title="Localização do escritório no Google Maps"
                width="100%"
                height="280"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full grayscale-[35%] contrast-[1.05]"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
