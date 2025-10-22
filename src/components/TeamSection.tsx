import React from "react";

interface TeamMember {
  name: string;
  role: string;
  expertise?: string;
}

export function TeamSection() {
  const head: TeamMember = { name: "Saravanakumar", role: "Head of LS ERP Operations" };

  const members: TeamMember[] = [
    { name: "Surendra Babu", role: "Senior Specialist", expertise: "SAP MM/WM" },
    { name: "Jayanth M", role: "Architect", expertise: "SAP PL2P" },
    { name: "Bala G", role: "Ass. Architect", expertise: "SAP O2C" },
    { name: "Sriram Prabhu", role: "Ass. Architect", expertise: "SAP EWM" },
    { name: "Dayanand", role: "Ass. Architect", expertise: "SAP TM" },
  ];

  // === Geometry (single canvas coordinates to keep lines/cards perfectly aligned) ===
  const VB_W = 1200; // virtual width
  const VB_H = 760;  // virtual height

  const BUS_Y = 240;          // horizontal bus line y
  const HEAD_Y = 80;          // head card top y
  const CARD_W = 220;
  const CARD_H = 110;

  // evenly space 5 child nodes across
  const XS = [0.1, 0.3, 0.5, 0.7, 0.9].map((p) => p * VB_W);

  // AMS box (horizontal) under the MIDDLE node
  const MID_INDEX = Math.floor(members.length / 2); // 2
  const AMS_W = 460;
  const AMS_H = 84;
  const AMS_Y = 520; // top of AMS box

  const STROKE = 6;

  // Rich accent rotation for child cards (all from approved palette)
  const richAccents = [
    "var(--rich-blue)",
    "var(--rich-green)",
    "var(--rich-red)",
    "var(--rich-purple)",
    "var(--rich-blue)",
  ];

  return (
    <section
      id="team"
      className="relative px-6"
      style={{
        // ✅ Single solid harmonic background (no gradient)
        backgroundColor: "var(--sensitive-pink)",
        minHeight: "100vh",
        paddingTop: "8rem",
        paddingBottom: "6rem",
      }}
    >
      <div className="mx-auto" style={{ maxWidth: 1400 }}>
        {/* Heading — black, bold, same size as previous section */}
        <h1
          style={{
            fontFamily: "'Varela Round', sans-serif",
            fontWeight: 900,
            textTransform: "uppercase",
            textAlign: "center",
            color: "black",            // ✅ black heading
            letterSpacing: "0.06em",
            lineHeight: 1.1,
            marginBottom: "2.5rem",
            fontSize: "4rem",          // ✅ same size used in your hero (≈ text-6xl)
            textShadow: "none",        // remove any pink undertone
            WebkitTextStroke: "0",
          }}
        >
          Meet the Team
        </h1>

        {/* Canvas: SVG for lines + absolutely placed cards at matching coordinates */}
        <div
          className="relative mx-auto"
          style={{ width: "96%", maxWidth: 1200, aspectRatio: `${VB_W} / ${VB_H}` }}
        >
          {/* Lines */}
          <svg viewBox={`0 0 ${VB_W} ${VB_H}`} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            {/* Use Rich Purple for structure lines to contrast Sensitive background */}
            <g stroke="var(--rich-purple)" strokeWidth={STROKE} strokeLinecap="round" fill="none">
              {/* vertical from head to bus */}
              <line x1={VB_W / 2} y1={HEAD_Y + CARD_H} x2={VB_W / 2} y2={BUS_Y} />

              {/* main horizontal bus */}
              <line x1={XS[0] - 80} y1={BUS_Y} x2={XS[XS.length - 1] + 80} y2={BUS_Y} />

              {/* taps from bus down to each card */}
              {XS.map((x) => (
                <line key={`tap-${x}`} x1={x} y1={BUS_Y} x2={x} y2={BUS_Y + 24} />
              ))}

              {/* short vertical into top of each card */}
              {XS.map((x) => (
                <line key={`into-${x}`} x1={x} y1={BUS_Y + 24} x2={x} y2={BUS_Y + CARD_H / 2} />
              ))}

              {/* vertical down from bottom of middle card to AMS */}
              <line
                x1={XS[MID_INDEX]}
                y1={BUS_Y + CARD_H}
                x2={XS[MID_INDEX]}
                y2={AMS_Y}
              />
            </g>
          </svg>

          {/* Head card (centered) — high contrast on sensitive background */}
          <AbsoluteAt x={VB_W / 2} y={HEAD_Y} centerX>
            <RectCard
              member={head}
              colors={{
                bg: "#ffffff",                             // white card for contrast
                border: "var(--rich-purple)",              // Rich accent
                text: "var(--rich-purple)" as const,       // headings in Rich
              }}
              width={CARD_W}
            />
          </AbsoluteAt>

          {/* Child cards aligned under taps (white cards with rotating Rich accents) */}
          {members.map((m, i) => (
            <AbsoluteAt key={m.name} x={XS[i]} y={BUS_Y + 24} centerX>
              <RectCard
                member={m}
                colors={{
                  bg: "#ffffff",
                  border: richAccents[i],
                  text: richAccents[i] as any,
                }}
                width={CARD_W}
              />
            </AbsoluteAt>
          ))}

          {/* AMS horizontal box under the center node — white with Rich Purple accents */}
          <AbsoluteAt x={XS[MID_INDEX]} y={AMS_Y} centerX>
            <AmsBox text="AMS" width={AMS_W} height={AMS_H} />
          </AbsoluteAt>
        </div>
      </div>
    </section>
  );
}

/* ===== absolute positioning helper (aligned to viewBox) ===== */
function AbsoluteAt({
  x,
  y,
  centerX = false,
  children,
}: {
  x: number;
  y: number;
  centerX?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${(x / 1200) * 100}%`,
        top: `${(y / 760) * 100}%`,
        transform: `translate(${centerX ? "-50%" : "0"}, 0)`,
      }}
    >
      {children}
    </div>
  );
}

/* ===== Card components ===== */
function RectCard({
  member,
  colors,
  width,
}: {
  member: { name: string; role: string; expertise?: string };
  colors: { bg: string; border: string; text: string };
  width?: number;
}) {
  return (
    <div
      className="rounded-xl shadow-xl"
      style={{
        width: width ?? 220,
        background: colors.bg,
        color: colors.text,
        border: `4px solid ${colors.border}`,
        padding: "16px 18px",
      }}
    >
      <div className="text-center">
        <div className="font-black tracking-wide text-base">{member.name}</div>
        <div className="opacity-90 text-xs mt-1" style={{ color: "black" }}>
          {member.role}
        </div>
        {member.expertise && (
          <div
            className="mt-1 text-xs font-extrabold uppercase leading-tight"
            style={{ letterSpacing: 0.6, color: "black" }}
          >
            {member.expertise}
          </div>
        )}
      </div>
    </div>
  );
}

function AmsBox({
  text,
  width = 420,
  height = 84,
}: {
  text: string;
  width?: number;
  height?: number;
}) {
  return (
    <div
      className="rounded-xl shadow-lg flex items-center justify-center"
      style={{
        width,
        height,
        background: "#ffffff",                 // white to contrast the section bg
        border: "4px solid var(--rich-purple)",
        color: "var(--rich-purple)",
        fontWeight: 900,
        fontSize: 24,
        letterSpacing: 2,
      }}
    >
      {text}
    </div>
  );
}
