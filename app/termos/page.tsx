import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos e condições de uso do site.",
};

export default function TermosPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-24 md:px-8">
      <Link
        href="/"
        className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
      >
        <ArrowLeft size={16} aria-hidden /> Voltar ao início
      </Link>
      <h1 className="font-display text-3xl font-bold text-white md:text-4xl">
        Termos de Uso
      </h1>
      <div className="mt-8 flex flex-col gap-6 text-sm leading-relaxed text-white/65 md:text-base">
        <h2 className="font-display text-xl font-bold text-white">
          1. Caráter informativo
        </h2>
        <p>
          O conteúdo deste site possui caráter meramente informativo e não
          constitui consulta, parecer ou aconselhamento jurídico. A publicidade
          aqui veiculada observa o Provimento nº 205/2021 do Conselho Federal
          da OAB.
        </p>
        <h2 className="font-display text-xl font-bold text-white">
          2. Ausência de garantia de resultados
        </h2>
        <p>
          Exemplos de atuações apresentados neste site ilustram a experiência
          do escritório e não constituem promessa ou garantia de resultados,
          pois cada caso possui particularidades próprias.
        </p>
        <h2 className="font-display text-xl font-bold text-white">
          3. Relação advogado-cliente
        </h2>
        <p>
          O envio de mensagem pelos canais de contato não estabelece, por si
          só, relação advogado-cliente, que se constitui apenas mediante
          contratação formal de honorários.
        </p>
        <h2 className="font-display text-xl font-bold text-white">
          4. Propriedade intelectual
        </h2>
        <p>
          Todo o conteúdo deste site (textos, marca, imagens e identidade
          visual) pertence à {site.name} e não pode ser reproduzido sem
          autorização prévia.
        </p>
      </div>
    </main>
  );
}
