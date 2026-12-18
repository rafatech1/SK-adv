import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import Logo from "./Logo";
import ProgressiveBlur from "./ProgressiveBlur";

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
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#atuacao", label: "Atuação" },
  { href: "#advogada", label: "A advogada" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)]">
          <div>
            <Logo size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/50">
              Advocacia especializada em Direito Previdenciário e Criminal.
              Atendimento presencial e online, para proteger seus direitos com
              segurança e agilidade.
            </p>
            <p className="mt-4 text-sm font-medium text-paper/70">
              {site.lawyer} — {site.oab}
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-paper/15 text-paper/60 transition-colors hover:border-paper hover:text-paper"
              >
                <InstagramIcon />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center border border-paper/15 text-paper/60 transition-colors hover:border-paper hover:text-paper"
              >
                <LinkedinIcon />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center border border-paper/15 text-paper/60 transition-colors hover:border-paper hover:text-paper"
              >
                <MessageCircle size={18} aria-hidden />
              </a>
            </div>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h3 className="mb-5 eyebrow">Navegação</h3>
            <ul className="flex flex-col gap-3">
              {nav.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-paper/60 transition-colors hover:text-paper"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-5 eyebrow">Legal</h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href="/privacidade"
                  className="text-sm text-paper/60 transition-colors hover:text-paper"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  href="/termos"
                  className="text-sm text-paper/60 transition-colors hover:text-paper"
                >
                  Termos de Uso
                </Link>
              </li>
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-paper/35">
              Este site trata dados pessoais em conformidade com a Lei Geral de
              Proteção de Dados (Lei nº 13.709/2018 — LGPD). As informações
              enviadas por formulário são utilizadas exclusivamente para retorno
              do contato e protegidas por sigilo profissional.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-paper/10 pt-8 text-xs text-paper/35 md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos os direitos
            reservados.
          </p>
          <p>
            Conteúdo meramente informativo, nos termos do Provimento nº 205/2021
            da OAB.
          </p>
        </div>
      </div>

      {/* Giant wordmark that dissolves downward into frosted grain */}
      <div aria-hidden className="relative overflow-hidden pt-4 pb-6">
        <p className="whitespace-nowrap text-center font-display text-[13.2vw] leading-[0.9] uppercase text-paper">
          Samia Karininy
        </p>
        <ProgressiveBlur
          className="absolute inset-x-0 bottom-0 h-[78%]"
          maxBlur={40}
          grain={0.45}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-b from-transparent to-ink" />
      </div>
    </footer>
  );
}
