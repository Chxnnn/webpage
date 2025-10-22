const BG = "linear-gradient(135deg, #8CD867 0%, #20B07F 100%)";

type Slide = {
  image: string;
  image2x?: string;
  accent: string;
};

export function MetricsSectionSimple() {
  const slides: Slide[] = [
    {
      image: "/metrics/ticket-trend-map.png",
      image2x: "/metrics/ticket-trend-map@2x.png",
      accent: "#5B3A99",
    },
    {
      image: "/metrics/system-wise-q2.png",
      image2x: "/metrics/system-wise-q2@2x.png",
      accent: "#E91E63",
    },
    {
      image: "/metrics/performance-trend.png",
      image2x: "/metrics/performance-trend@2x.png",
      accent: "#FDB913",
    },
  ];

  return (
    <section id="metrics" className="w-full" style={{ background: BG }}>
      <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-8 py-16 sm:py-24">
        <h2 className="text-white text-4xl sm:text-5xl font-extrabold tracking-wide drop-shadow mb-10 sm:mb-14">
          Key Metrics
        </h2>

        <div className="space-y-16 sm:space-y-20 lg:space-y-24">
          {slides.map((s, i) => (
            <SimpleImage key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SimpleImage({ image, image2x, accent }: Slide) {
  return (
    <div
      className="relative rounded-3xl overflow-hidden"
      style={{
        border: `2px solid ${accent}`,
        boxShadow: "0 12px 28px rgba(0,0,0,.18)",
      }}
    >
      <div style={{ background: "white" }}>
        <img
          src={image}
          srcSet={image2x ? `${image} 1x, ${image2x} 2x` : undefined}
          alt="Metrics graphic"
          loading="lazy"
          decoding="async"
          className="w-full h-auto block"
          style={{ imageRendering: "auto", maxWidth: "100%", display: "block" }}
        />
      </div>
    </div>
  );
}
