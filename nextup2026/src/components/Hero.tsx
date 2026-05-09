import Navbar from "./Navbar";

// Ganti setiap import placeholder di bawah dengan file gambar asli kamu
// Contoh: import illusBook from "../assets/illus-book.png";
const ILLUSTRATIONS = [
  {
    label: "Illus Buku",
    style: { top: 90, left: 130, transform: "rotate(-12deg)" },
  },
  {
    label: "Illus Tas",
    style: { bottom: 120, left: 80, transform: "rotate(-6deg)" },
  },
  {
    label: "Illus Palet",
    style: { top: 80, right: 110, transform: "rotate(8deg)" },
  },
  {
    label: "Illus Pensil",
    style: { bottom: 130, right: 120, transform: "rotate(15deg)" },
  },
];

function FloatingPlaceholder({
  label,
  style,
  circle = false,
}: {
  label: string;
  style: React.CSSProperties;
  circle?: boolean;
}) {
  return (
    // Hapus komponen ini dan ganti dengan:
    // <img src={illusXxx} alt="" className="absolute pointer-events-none w-24" style={style} />
    <div
      className="absolute pointer-events-none flex flex-col items-center justify-center bg-white/25 border-2 border-dashed border-white/50 text-white/70 text-xs font-bold"
      style={{
        width: 96,
        height: 96,
        borderRadius: circle ? "50%" : 16,
        ...style,
      }}
    >
      <span className="text-lg mb-1">🖼️</span>
      <span>{label}</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #c2ece0 0%, #9ddfcf 25%, #69cfb8 55%, #3bbf97 100%)",
      }}
    >
      <Navbar />

      {ILLUSTRATIONS.map((illus, i) => (
        <FloatingPlaceholder
          key={i}
          label={illus.label}
          style={illus.style}
          circle={i === 2}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center px-6 pt-28 pb-16">
        <p className="text-xs font-bold tracking-widest text-[#1a5c42] uppercase mb-3">
          Next Up! 2026
        </p>

        {/*
          Jika punya file PNG judul, ganti <h1> ini dengan:
          <img src={titleNextUp} alt="NEXT UP" className="w-[560px] max-w-full mb-4" />
        */}
        <h1
          className="font-extrabold leading-none mb-4 select-none"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "clamp(72px, 14vw, 120px)",
            color: "white",
            WebkitTextStroke: "3px rgba(255,255,255,0.4)",
            textShadow: "0 4px 24px rgba(0,0,0,0.06)",
            letterSpacing: "-2px",
          }}
        >
          NEXT UP
        </h1>

        <p className="text-base font-extrabold text-[#1a4d38] mb-3 md:text-lg">
          New Era Experience To Unleash Potential! 2026
        </p>

        <p className="text-sm text-[#2d6b52] max-w-md leading-relaxed mb-8">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href="#pendaftaran"
            className="bg-[#2b4a3c] text-white text-sm font-bold px-8 py-3.5 rounded-full hover:bg-[#1e3529] transition-colors shadow-md"
          >
            Daftar Sekarang
          </a>
          <a
            href="#timeline"
            className="bg-white text-[#2b4a3c] border-2 border-[#2b4a3c] text-sm font-bold px-8 py-3.5 rounded-full hover:bg-gray-50 transition-colors"
          >
            Lihat Timeline
          </a>
        </div>
      </div>
    </section>
  );
}
