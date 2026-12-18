export const site = {
  name: "Samia Karininy Advocacia",
  lawyer: "Samia Karininy",
  oab: "OAB/SP 000.000",
  phone: "+55 (11) 99999-9999",
  phoneRaw: "5511999999999",
  email: "contato@samiakarininy.adv.br",
  address: "Av. Paulista, 1000 — Sala 101, Bela Vista, São Paulo/SP",
  instagram: "https://www.instagram.com/samiakarininy.adv",
  linkedin: "https://www.linkedin.com/in/samiakarininy-adv",
  /**
   * Foto da advogada SEM fundo (PNG transparente) em /public. Enquanto for
   * null, o hero usa a foto original com as bordas esfumadas.
   * Ex.: portraitCutout: "/advogada-recorte.png",
   */
  portraitCutout: null as string | null,
  /** Mostra a foto da advogada no topo da página (false = só a estátua). */
  heroPortrait: false,
  /**
   * Imagem (PNG sem fundo) da estátua no topo, no lugar do desenho.
   * null = usa a estátua desenhada.
   */
  statueImage: "/estatua.png" as string | null,
  mapsEmbed:
    "https://www.google.com/maps?q=Av.+Paulista,+1000,+S%C3%A3o+Paulo,+SP&output=embed",
};

export function whatsappLink(message?: string) {
  const text = encodeURIComponent(
    message ??
      "Olá! Visitei o site do escritório e gostaria de agendar uma consulta.",
  );
  return `https://wa.me/${site.phoneRaw}?text=${text}`;
}
