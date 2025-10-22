// Simple glass tiles (no icons), still no beige.

type SimpleItem = { title: string; desc: React.ReactNode };

export function WhatWeDoSectionSimple() {
  const items: SimpleItem[] = [
    {
      title: "Supporting",
      desc: (
        <>
          Enable AMS Team to access <strong>subject matter expertise</strong> by facilitating
          knowledge transfer and documenting best practices.
        </>
      ),
    },
    {
      title: "Guiding",
      desc: (
        <>
          Provide <strong>standard methodologies</strong> and <strong>knowledge</strong> for teams to
          leverage so solutions effectively meet LS business needs.
        </>
      ),
    },
    {
      title: "Learning",
      desc: (
        <>
          Provide <strong>training and development</strong> and enable engagement based on identified
          interaction points and adoption strategies.
        </>
      ),
    },
    {
      title: "Monitoring",
      desc: (
        <>
          Effective <strong>metric settings</strong> and monitoring of day-to-day operations to make
          deliverables effective. <em>Monitoring = Mentoring</em>.
        </>
      ),
    },
    {
      title: "Governing",
      desc: (
        <>
          <strong>Monitor progress</strong> and act as gatekeeper for production applications and
          deliver <strong>quality of services</strong>.
        </>
      ),
    },
  ];

  return (
    <section
      id="what-we-do"
      className="py-16 px-6"
      style={{ background: "linear-gradient(135deg, #8CD867 0%, #20B07F 100%)" }}
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-white text-center mb-2">What we do .. !</h2>
        <p className="text-white/90 text-center mb-10">LS NOW &amp; NEXT ERP Operating Model</p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-2xl p-5 border"
              style={{
                background: "rgba(255,255,255,0.08)",
                borderColor: "rgba(255,255,255,0.28)",
                boxShadow: "0 10px 24px rgba(0,0,0,0.18)",
                backdropFilter: "blur(6px)",
              }}
            >
              <h3 className="m-0 text-white font-semibold mb-2">{it.title}</h3>
              <p className="text-sm leading-6 text-white/90">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
