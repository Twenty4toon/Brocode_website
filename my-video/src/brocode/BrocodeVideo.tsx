import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, FONT_MONO, FONT_UI } from "./theme";
import { LogoMark } from "./Logo";

/* ---------- helpers ---------- */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Fade a scene in at its start and out at its end (local frame numbers).
const useSceneFade = (length: number) => {
  const frame = useCurrentFrame();
  const fade = interpolate(
    frame,
    [0, 15, length - 15, length],
    [0, 1, 1, 0],
    clamp,
  );
  return { frame, fade };
};

/* ---------- shared background ---------- */

const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {/* grid pattern like the site hero */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(rgba(48,54,61,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(48,54,61,0.3) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 75%)",
        }}
      />
      {/* golden glow, breathing */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          top: -260,
          right: -220,
          background:
            "radial-gradient(circle, rgba(245,184,61,0.13) 0%, transparent 70%)",
          opacity: interpolate(
            frame % 300,
            [0, 150, 300],
            [0.75, 1, 0.75],
            clamp,
          ),
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          bottom: -260,
          left: -200,
          background:
            "radial-gradient(circle, rgba(245,184,61,0.08) 0%, transparent 70%)",
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- Scene 1: logo intro ---------- */

const SceneIntro: React.FC = () => {
  const { frame, fade } = useSceneFade(115);
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 8, fps, config: { damping: 13, stiffness: 120 } });
  const word = spring({ frame: frame - 42, fps, config: { damping: 15 } });
  const tagOp = interpolate(frame, [62, 85], [0, 1], clamp);
  const blink = Math.floor(frame / 15) % 2 === 0;

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: fade }}>
      <div style={{ transform: `scale(${pop})` }}>
        <LogoMark size={250} />
      </div>
      <div
        style={{
          marginTop: 44,
          display: "flex",
          alignItems: "baseline",
          fontFamily: FONT_UI,
          fontWeight: 700,
          fontSize: 118,
          letterSpacing: "-0.03em",
          color: C.text,
          opacity: word,
          transform: `translateY(${(1 - word) * 50}px)`,
        }}
      >
        Brocode
        <span style={{ color: C.accent, opacity: blink ? 1 : 0, marginLeft: 8 }}>|</span>
      </div>
      <div
        style={{
          marginTop: 18,
          fontFamily: FONT_UI,
          fontSize: 42,
          color: C.text2,
          opacity: tagOp,
          transform: `translateY(${(1 - tagOp) * 24}px)`,
        }}
      >
        Your local coding agent
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Scene 2: hero message ---------- */

const SceneHero: React.FC = () => {
  const { frame, fade } = useSceneFade(200);
  const badge = spring({ frame: frame - 5, fps: useVideoConfig().fps, config: { damping: 15 } });
  const l1 = interpolate(frame, [15, 40], [0, 1], clamp);
  const l2 = spring({ frame: frame - 35, fps: useVideoConfig().fps, config: { damping: 15 } });
  const sub = interpolate(frame, [60, 85], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: fade }}>
      <div style={{ maxWidth: 1400, textAlign: "center" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 24px",
            border: `1px solid rgba(245,184,61,0.35)`,
            background: "rgba(245,184,61,0.08)",
            borderRadius: 100,
            color: C.accent,
            fontFamily: FONT_UI,
            fontSize: 28,
            fontWeight: 500,
            opacity: badge,
            transform: `scale(${0.8 + badge * 0.2})`,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: C.accent,
              boxShadow: "0 0 12px rgba(245,184,61,0.8)",
            }}
          />
          v0.4.0 — Now Available
        </div>
        <div
          style={{
            marginTop: 40,
            fontFamily: FONT_UI,
            fontWeight: 700,
            fontSize: 124,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            color: C.text,
            opacity: l1,
            transform: `translateY(${(1 - l1) * 40}px)`,
          }}
        >
          Code faster with
        </div>
        <div
          style={{
            fontFamily: FONT_UI,
            fontWeight: 700,
            fontSize: 124,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            color: C.accent,
            opacity: l2,
            transform: `translateY(${(1 - l2) * 60}px)`,
            textShadow: "0 0 60px rgba(245,184,61,0.35)",
          }}
        >
          Brocode.
        </div>
        <div
          style={{
            marginTop: 36,
            fontFamily: FONT_UI,
            fontSize: 44,
            color: C.text2,
            opacity: sub,
            transform: `translateY(${(1 - sub) * 24}px)`,
          }}
        >
          No cloud. No compromises.
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Scene 3: animated terminal demo ---------- */

type Seg = { t: string; c?: string };

const Typewriter: React.FC<{
  segs: Seg[];
  chars: number;
  size?: number;
  cursor?: boolean;
}> = ({ segs, chars, size = 40, cursor = false }) => {
  let used = 0;
  return (
    <span style={{ fontFamily: FONT_MONO, fontSize: size, whiteSpace: "pre" }}>
      {segs.map((seg, i) => {
        const start = used;
        used += seg.t.length;
        if (chars <= start) return null;
        const shown = seg.t.slice(0, Math.min(seg.t.length, chars - start));
        return (
          <span key={i} style={{ color: seg.c ?? C.text2 }}>
            {shown}
          </span>
        );
      })}
      {cursor && <span style={{ color: C.accent }}>▌</span>}
    </span>
  );
};

const SceneTerminal: React.FC = () => {
  const { frame, fade } = useSceneFade(355);
  const win = spring({ frame: frame - 5, fps: useVideoConfig().fps, config: { damping: 16 } });

  const lines: { at: number; speed: number; segs: Seg[]; num: string }[] = [
    { at: 25, speed: 1.4, num: "1", segs: [{ t: "// Ask Brocode to plan your feature", c: C.muted }] },
    {
      at: 70, speed: 1.1, num: "2",
      segs: [
        { t: "@ ", c: C.red },
        { t: "Add dark mode toggle to the navbar", c: C.accent },
      ],
    },
    {
      at: 150, speed: 1.3, num: "3",
      segs: [
        { t: "Brocode → ", c: C.blue },
        { t: "Plan created: ", c: C.text2 },
        { t: "3 files to update", c: C.purple },
      ],
    },
    {
      at: 205, speed: 1.2, num: "4",
      segs: [
        { t: "Brocode → ", c: C.blue },
        { t: "✓ styles.css  ✓ navbar.tsx  ✓ types.d.ts", c: C.green },
      ],
    },
    {
      at: 255, speed: 1.2, num: "5",
      segs: [
        { t: "Brocode → ", c: C.blue },
        { t: "Allow these changes? ", c: C.text2 },
        { t: "[Approve]", c: C.orange },
      ],
    },
  ];

  const approveGlow = interpolate(frame, [300, 320, 340], [0, 1, 0.4], clamp);

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: fade }}>
      <div
        style={{
          width: 1440,
          background: C.bgPanel,
          border: `1px solid ${C.border}`,
          borderRadius: 16,
          boxShadow: "0 8px 48px rgba(0,0,0,0.55)",
          overflow: "hidden",
          opacity: win,
          transform: `scale(${0.92 + win * 0.08}) translateY(${(1 - win) * 30}px)`,
        }}
      >
        {/* header */}
        <div
          style={{
            height: 56,
            background: C.bgCard,
            borderBottom: `1px solid ${C.border}`,
            display: "flex",
            alignItems: "center",
            padding: "0 24px",
            gap: 10,
          }}
        >
          {["#ff5f57", "#ffbd2e", "#28ca41"].map((col) => (
            <span key={col} style={{ width: 16, height: 16, borderRadius: "50%", background: col }} />
          ))}
          <span
            style={{
              marginLeft: 16,
              fontFamily: FONT_UI,
              fontSize: 24,
              color: C.muted,
              fontWeight: 500,
            }}
          >
            My Project — Brocode
          </span>
        </div>
        {/* body */}
        <div style={{ padding: "36px 44px", minHeight: 560 }}>
          {lines.map((line, i) => {
            const chars = Math.max(0, Math.floor((frame - line.at) * line.speed));
            const typing = frame >= line.at;
            const done = chars >= line.segs.reduce((a, s) => a + s.t.length, 0);
            const isLastVisible =
              typing &&
              !lines
                .slice(i + 1)
                .some((l) => frame >= l.at + 2);
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 28,
                  padding: "13px 0 13px 20px",
                  borderLeft: isLastVisible
                    ? `3px solid ${C.accent}`
                    : "3px solid transparent",
                  background: isLastVisible ? "rgba(245,184,61,0.05)" : "transparent",
                  opacity: typing ? 1 : 0,
                }}
              >
                <span style={{ fontFamily: FONT_MONO, fontSize: 28, color: C.muted, minWidth: 34 }}>
                  {line.num}
                </span>
                <Typewriter
                  segs={line.segs}
                  chars={chars}
                  cursor={isLastVisible && !done && frame % 16 < 8}
                />
                {i === 4 && done && (
                  <span
                    style={{
                      marginLeft: 10,
                      padding: "6px 20px",
                      background: C.accent,
                      color: C.bg,
                      borderRadius: 8,
                      fontFamily: FONT_UI,
                      fontWeight: 600,
                      fontSize: 28,
                      boxShadow: `0 0 ${24 + approveGlow * 40}px rgba(245,184,61,${0.3 + approveGlow * 0.4})`,
                    }}
                  >
                    Allow
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Scene 4: local-first architecture ---------- */

const ArchCard: React.FC<{
  label: string;
  detail: string;
  icon: React.ReactNode;
  from: number;
  tags?: string[];
}> = ({ label, detail, icon, from, tags }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - from, fps, config: { damping: 14 } });
  return (
    <div
      style={{
        width: tags ? 420 : 320,
        minHeight: 260,
        background: C.bgCard2,
        border: `1px solid ${C.border}`,
        borderRadius: 12,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        padding: "32px 28px",
        opacity: s,
        transform: `translateY(${(1 - s) * 60}px)`,
      }}
    >
      <div style={{ color: C.accent }}>{icon}</div>
      <div style={{ fontFamily: FONT_UI, fontWeight: 600, fontSize: 40, color: C.text }}>
        {label}
      </div>
      <div style={{ fontFamily: FONT_UI, fontSize: 30, color: C.text2 }}>{detail}</div>
      {tags && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginTop: 6 }}>
          {tags.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: FONT_MONO,
                fontSize: 24,
                color: C.accent,
                background: "rgba(245,184,61,0.08)",
                padding: "6px 14px",
                borderRadius: 6,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

const Connector: React.FC<{ label: string; from: number }> = ({ label, from }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [from, from + 20], [0, 1], clamp);
  const dot = interpolate(frame, [from, from + 90], [0, 1], clamp);
  const pulse = Math.max(0, Math.min(1, dot));
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        opacity: op,
      }}
    >
      <svg width="170" height="20">
        <line
          x1="0" y1="10" x2="170" y2="10"
          stroke={C.accent}
          strokeWidth="3"
          strokeDasharray="10 7"
          strokeDashoffset={-frame * 1.2}
          opacity="0.6"
        />
        <circle cx={pulse * 170} cy="10" r="6" fill={C.accent} />
      </svg>
      <span style={{ fontFamily: FONT_MONO, fontSize: 22, color: C.accent }}>
        {label}
      </span>
    </div>
  );
};

const SceneArch: React.FC = () => {
  const { frame, fade } = useSceneFade(235);
  const title = interpolate(frame, [5, 25], [0, 1], clamp);

  const laptopIcon = (
    <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
  const serverIcon = (
    <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" />
      <circle cx="6" cy="6" r="1" fill="currentColor" />
      <circle cx="6" cy="18" r="1" fill="currentColor" />
    </svg>
  );
  const modelIcon = (
    <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: fade }}>
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: FONT_UI,
            fontWeight: 700,
            fontSize: 84,
            letterSpacing: "-0.02em",
            color: C.text,
            opacity: title,
            transform: `translateY(${(1 - title) * 30}px)`,
          }}
        >
          Local-first <span style={{ color: C.accent }}>by design</span>
        </div>
        <div
          style={{
            marginTop: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 34,
          }}
        >
          <ArchCard from={35} icon={laptopIcon} label="Laptop" detail="Brocode Client · your project files" />
          <Connector from={55} label="🔒 encrypted connection" />
          <ArchCard from={75} icon={serverIcon} label="Model PC" detail="Brocode Server · GPU-accelerated AI" />
          <Connector from={100} label="local loading" />
          <ArchCard
            from={120}
            icon={modelIcon}
            label="Models"
            detail="run on your hardware"
            tags={["Qwen4", "Qwen3.6", "gpt-oss", "Gemma 4"]}
          />
        </div>
        <div
          style={{
            marginTop: 56,
            fontFamily: FONT_UI,
            fontSize: 36,
            color: C.text2,
            opacity: interpolate(frame, [150, 175], [0, 1], clamp),
          }}
        >
          Your code never touches a cloud server.
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Scene 5: Plan. Approve. Build. + models ---------- */

const SceneWords: React.FC = () => {
  const { frame, fade } = useSceneFade(150);
  const { fps } = useVideoConfig();
  const words = ["Plan.", "Approve.", "Build."];
  const tagOp = interpolate(frame, [55, 80], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: fade }}>
      <div style={{ display: "flex", gap: 60, alignItems: "baseline" }}>
        {words.map((w, i) => {
          const s = spring({ frame: frame - 8 - i * 18, fps, config: { damping: 13 } });
          const isAccent = i === 1;
          return (
            <span
              key={w}
              style={{
                fontFamily: FONT_UI,
                fontWeight: 700,
                fontSize: 130,
                letterSpacing: "-0.03em",
                color: isAccent ? C.accent : C.text,
                opacity: s,
                transform: `translateY(${(1 - s) * 80}px)`,
                textShadow: isAccent ? "0 0 60px rgba(245,184,61,0.35)" : "none",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
      <div
        style={{
          marginTop: 70,
          display: "flex",
          gap: 22,
          opacity: tagOp,
          transform: `translateY(${(1 - tagOp) * 20}px)`,
        }}
      >
        {["Qwen4", "Qwen3.6", "gpt-oss", "Gemma 4", "and more"].map((t) => (
          <span
            key={t}
            style={{
              fontFamily: FONT_MONO,
              fontSize: 32,
              color: C.text2,
              background: C.bgPanel,
              border: `1px solid ${C.border}`,
              padding: "10px 24px",
              borderRadius: 8,
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Scene 6: outro ---------- */

const SceneOutro: React.FC<{ length: number }> = ({ length }) => {
  const { frame, fade } = useSceneFade(length);
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 5, fps, config: { damping: 13 } });
  const word = spring({ frame: frame - 25, fps, config: { damping: 15 } });
  const line1 = interpolate(frame, [45, 65], [0, 1], clamp);
  const line2 = interpolate(frame, [70, 90], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: fade }}>
      <div style={{ transform: `scale(${pop})` }}>
        <LogoMark size={170} />
      </div>
      <div
        style={{
          marginTop: 34,
          fontFamily: FONT_UI,
          fontWeight: 700,
          fontSize: 96,
          letterSpacing: "-0.03em",
          color: C.text,
          opacity: word,
          transform: `translateY(${(1 - word) * 40}px)`,
        }}
      >
        Brocode
      </div>
      <div
        style={{
          marginTop: 26,
          fontFamily: FONT_UI,
          fontSize: 46,
          color: C.accent,
          fontWeight: 600,
          opacity: line1,
          transform: `translateY(${(1 - line1) * 20}px)`,
        }}
      >
        No cloud. No compromises.
      </div>
      <div
        style={{
          marginTop: 16,
          fontFamily: FONT_UI,
          fontSize: 36,
          color: C.text2,
          opacity: line2,
        }}
      >
        Your local coding agent · v0.4.0
      </div>
    </AbsoluteFill>
  );
};

/* ---------- main composition ---------- */

export const BrocodeVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Backdrop />
      <Sequence from={0} durationInFrames={115} layout="none">
        <SceneIntro />
      </Sequence>
      <Sequence from={100} durationInFrames={200} layout="none">
        <SceneHero />
      </Sequence>
      <Sequence from={285} durationInFrames={355} layout="none">
        <SceneTerminal />
      </Sequence>
      <Sequence from={625} durationInFrames={235} layout="none">
        <SceneArch />
      </Sequence>
      <Sequence from={845} durationInFrames={150} layout="none">
        <SceneWords />
      </Sequence>
      <Sequence from={975} durationInFrames={165} layout="none">
        <SceneOutro length={165} />
      </Sequence>
    </AbsoluteFill>
  );
};