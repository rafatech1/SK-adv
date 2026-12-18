import BlurWords from "./BlurWords";

export default function Statement() {
  return (
    <section aria-label="Manifesto" className="relative py-28 md:py-44">
      <div className="mx-auto max-w-[1100px] px-5 md:px-8">
        <BlurWords
          className="font-serif text-4xl leading-[1.12] text-paper md:text-6xl"
          segments={[
            {
              text: "Um benefício negado ou uma prisão em flagrante não esperam. Nas primeiras horas, cada documento entregue e cada palavra dita pesam até a decisão final.",
            },
            {
              text: "Antes de falar com o INSS ou com a polícia, fale com a sua advogada.",
              italic: true,
            },
          ]}
        />
      </div>
    </section>
  );
}
