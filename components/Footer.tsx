import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import Logo from "./Logo";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const nav = [
  { href: "#sobre", label: "Sobre" },
  { href: "#areas", label: "Áreas de Atuação" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#faq", label: "Dúvidas Frequentes" },
  { href: "#contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)]">
          <div>
            <Logo size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/50">
              Advocacia especializada em Direito Previdenciário e Criminal.
              Atendimento presencial e online, para proteger seus direitos com
              segurança e agilidade.
            </p>
            <p className="mt-4 text-sm font-medium text-white/70">
              {site.lawyer} — {site.oab}
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-accent/60 hover:text-accent"
              >
                <InstagramIcon />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-accent/60 hover:text-accent"
              >
                <LinkedinIcon />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-accent/60 hover:text-accent"
              >
                <MessageCircle size={18} aria-hidden />
              </a>
            </div>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Navegação
            </h3>
            <ul className="flex flex-col gap-3">
              {nav.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-white/60 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Legal
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href="/privacidade"
                  className="text-sm text-white/60 transition-colors hover:text-accent"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  href="/termos"
                  className="text-sm text-white/60 transition-colors hover:text-accent"
                >
                  Termos de Uso
                </Link>
              </li>
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-white/35">
              Este site trata dados pessoais em conformidade com a Lei Geral de
              Proteção de Dados (Lei nº 13.709/2018 — LGPD). As informações
              enviadas por formulário são utilizadas exclusivamente para
              retorno do contato e protegidas por sigilo profissional.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-white/35 md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos os direitos
            reservados.
          </p>
          <p>
            Conteúdo meramente informativo, nos termos do Provimento nº
            205/2021 da OAB.
          </p>
        </div>
      </div>
    </footer>
  );
}
