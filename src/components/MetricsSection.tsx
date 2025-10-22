import { useEffect } from "react";

// ✅ New background (different from What We Do)
const BG = "var(--sensitive-green)"; // soft green for visual separation

type Slide = {
  image: string;
  image2x?: string;
};

export function MetricsSection() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("show")),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".fade-in").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const slides: Slide[] = [
    { image: "/metrics/ticket-trend-map.png", image2x: "/metrics/ticket-trend-map@2x.png" },
    { image: "/metrics/system-wise-q2.png", image2x: "/metrics/system-wise-q2@2x.png" },
    { image: "/metrics/performance-trend.png", image2x: "/metrics/performance-trend@2x.png" },
  ];

  return (
    <>
      <style>{`
        /* Animation */
        .fade-in {
          opacity: 0;
          transform: translateY(25px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .fade-in.show {
          opacity: 1;
          transform: translateY(0);
        }

        /* Heading (pure black, bold, consistent) */
        .metrics-heading {
          font-family: 'Varela Round', sans-serif;
          font-size: 4rem;
          font-weight: 900;
          text-transform: uppercase;
          color: black;
          text-align: center;
          letter-spacing: 0.06em;
          margin-bottom: 4rem;
          line-height: 1.1;
          text-shadow: none;
          -webkit-text-stroke: 0;
          filter: none;
        }

        @media (max-width: 1024px) {
          .metrics-heading {
            font-size: 3rem;
            letter-spacing: 2px;
          }
        }

        /* Metric Cards */
        .metric-card {
          background: #ffffff;
          border-radius: 20px;
          border: 2px solid var(--rich-blue);
          box-shadow: 0 8px 26px rgba(0, 0, 0, 0.12);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          overflow: hidden;
        }
        .metric-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 34px rgba(0, 0, 0, 0.18);
        }

        .metric-frame {
          position: relative;
          aspect-ratio: 16 / 9;
          background: #ffffff;
          padding: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .metric-img {
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 4rem;
          justify-items: center;
          align-items: start;
        }

        .metrics-bottom {
          margin-top: 6rem;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        @media (max-width: 900px) {
          .metrics-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .metrics-bottom {
            margin-top: 4rem;
          }
        }
      `}</style>

      <section id="metrics" className="w-full" style={{ background: BG }}>
        <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-8 py-24 sm:py-28">
          <h2 className="fade-in metrics-heading">KEY METRICS</h2>

          {/* Top charts */}
          <div className="metrics-grid fade-in">
            {slides.slice(0, 2).map((s, i) => (
              <article key={i} className="metric-card" style={{ maxWidth: "700px" }}>
                <div className="metric-frame">
                  <img
                    className="metric-img"
                    src={s.image}
                    srcSet={s.image2x ? `${s.image} 1x, ${s.image2x} 2x` : undefined}
                    alt="Metrics"
                    loading="lazy"
                  />
                </div>
              </article>
            ))}
          </div>

          {/* Bottom chart */}
          <div className="metrics-bottom fade-in">
            <article className="metric-card" style={{ maxWidth: "950px" }}>
              <div className="metric-frame">
                <img
                  className="metric-img"
                  src={slides[2].image}
                  srcSet={slides[2].image2x ? `${slides[2].image} 1x, ${slides[2].image2x} 2x` : undefined}
                  alt="Metrics"
                  loading="lazy"
                />
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
