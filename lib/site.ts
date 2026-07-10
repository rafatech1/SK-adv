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
