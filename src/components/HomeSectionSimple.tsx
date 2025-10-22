import { Card } from "./ui/card";

export function HomeSection() {
  return (
    <section id="home">
      {/* Solid brand background (Rich Purple) */}
      <div
        className="min-h-screen flex flex-col items-center text-center px-8 py-20"
        style={{ backgroundColor: "var(--rich-purple)" }}
      >
        {/* Hero Section */}
        <div className="max-w-4xl mb-16">
          <h1
            className="mb-8 font-extrabold uppercase tracking-wide"
            style={{
              color: "black", // Solid black heading
              fontSize: "4rem", // Larger font size for emphasis
              fontWeight: 900,
              lineHeight: 1.2,
              textShadow: "none", // remove any pink undertone
              WebkitTextStroke: "0",
              textDecoration: "none",
              letterSpacing: "1.5px", // Slight corporate-style spacing
            }}
          >
            Welcome to LS ERP Operations
          </h1>
          <p
            className="mb-12"
            style={{
              color: "rgba(255,255,255,0.9)", // soft white contrast text
              fontSize: "1.125rem",
              lineHeight: 1.75,
              maxWidth: "800px",
              margin: "0 auto",
            }}
          >
            Driving operational excellence for Merck Life Science through smarter,
            faster, and more reliable ERP operations. We empower business teams
            worldwide by ensuring stable, efficient, and compliant SAP ERP systems
            that enable seamless performance and innovation.
          </p>
        </div>

        {/* Content Section */}
        <div className="w-full px-8 max-w-6xl">
          {/* Who We Are Card */}
          <Card
            className="mb-8 p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl bg-white text-left"
            style={{
              color: "black",
            }}
          >
            <h3 className="mb-4 text-2xl font-bold" style={{ color: "var(--rich-purple)" }}>
              Who We Are
            </h3>
            <p className="leading-relaxed mb-4">
              We are a dedicated team under Merck IT PALO, combining deep SAP
              experience with a passion for continuous improvement. Supporting over
              1500 global users and delivering 20,000+ tickets annually, we focus on
              stabilizing, scaling, and safeguarding Merck’s LS ERP systems.
            </p>
            <p className="leading-relaxed mb-4">
              Our achievements speak for themselves — 85% 3-day ticket closure rate,
              less than 2% reopen rate, and a 76% reduction in long-running tickets,
              contributing to €0.29M in savings and a 95% customer satisfaction rate.
            </p>
            <p className="leading-relaxed">
              Together, we transform challenges into opportunities, enabling smarter
              operations, stronger governance, and lasting business value — because
              at LS ERP Operations, success is not just about maintaining systems,
              but empowering innovation.
            </p>
          </Card>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission Card */}
            <Card className="p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl bg-white text-left">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="p-3 rounded-lg"
                  style={{ backgroundColor: "var(--rich-blue)" }}
                >
                  <span className="text-2xl text-white">🎯</span>
                </div>
                <h3
                  className="text-2xl font-bold"
                  style={{ color: "var(--rich-blue)" }}
                >
                  Mission
                </h3>
              </div>
              <p className="text-black leading-relaxed">
                Our mission is to deliver smarter, faster, and more resilient ERP
                operations that empower Merck’s global Life Science business. We
                ensure operational stability, audit compliance, and consistent
                high-quality service through innovation, automation, and
                collaboration. By leveraging advanced SAP expertise, we help
                business teams work efficiently and achieve exceptional outcomes.
              </p>
            </Card>

            {/* Vision Card */}
            <Card className="p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl bg-white text-left">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="p-3 rounded-lg"
                  style={{ backgroundColor: "var(--rich-green)" }}
                >
                  <span className="text-2xl text-white">👁️</span>
                </div>
                <h3
                  className="text-2xl font-bold"
                  style={{ color: "var(--rich-green)" }}
                >
                  Vision
                </h3>
              </div>
              <p className="text-black leading-relaxed">
                We envision becoming a global benchmark in ERP operational
                excellence — where technology, teamwork, and governance unite to
                enable science and business success. Our goal is to achieve zero
                reoccurring issues, maintain 90%+ SLA adherence, and build a
                sustainable, data-driven, and future-ready ERP ecosystem.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
