import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Saiba como tratamos seus dados pessoais em conformidade com a LGPD.",
};

export default function PrivacidadePage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-24 md:px-8">
      <Link
        href="/"
        className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
      >
        <ArrowLeft size={16} aria-hidden /> Voltar ao início
      </Link>
      <h1 className="font-display text-3xl font-bold text-white md:text-4xl">
        Política de Privacidade
      </h1>
      <div className="mt-8 flex flex-col gap-6 text-sm leading-relaxed text-white/65 md:text-base">
        <p>
          A {site.name} respeita a sua privacidade e trata dados pessoais em
          conformidade com a Lei Geral de Proteção de Dados (Lei nº
          13.709/2018 — LGPD).
        </p>
        <h2 className="font-display text-xl font-bold text-white">
          1. Dados coletados
        </h2>
        <p>
          Coletamos apenas os dados fornecidos voluntariamente por você em
          nossos canais de contato (nome, e-mail, telefone e a descrição do seu
          caso), com a finalidade exclusiva de retornar o contato e prestar
          orientação jurídica.
        </p>
        <h2 className="font-display text-xl font-bold text-white">
          2. Uso e compartilhamento
        </h2>
        <p>
          Seus dados não são vendidos nem compartilhados com terceiros para
          fins comerciais. Informações relativas a casos jurídicos são
          protegidas pelo sigilo profissional previsto no Estatuto da Advocacia
          e no Código de Ética e Disciplina da OAB.
        </p>
        <h2 className="font-display text-xl font-bold text-white">
          3. Seus direitos
        </h2>
        <p>
          Você pode, a qualquer momento, solicitar acesso, correção,
          portabilidade ou exclusão dos seus dados, bem como revogar
          consentimentos, pelo e-mail{" "}
          <a href={`mailto:${site.email}`} className="text-accent hover:underline">
            {site.email}
          </a>
          .
        </p>
        <h2 className="font-display text-xl font-bold text-white">
          4. Segurança
        </h2>
        <p>
          Adotamos medidas técnicas e organizacionais adequadas para proteger
          seus dados contra acessos não autorizados, perda ou alteração.
        </p>
      </div>
    </main>
  );
}
