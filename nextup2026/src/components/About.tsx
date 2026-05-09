import { REASONS } from "../data";

function SectionBadge({ label }: { label: string }) {
  return (
    <span className="inline-block bg-teal-100 text-teal-700 text-xs font-bold px-4 py-1 rounded-full mb-6">
      {label}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <SectionBadge label="Tentang Event" />

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
              Next Up! 2026
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim
              ad minim veniam.
            </p>

            <div className="bg-teal-50 border-l-4 border-teal-500 px-5 py-4 rounded-r-xl mb-8">
              <p className="text-xs font-bold text-teal-800 mb-1 uppercase tracking-wide">
                Tema
              </p>
              <p className="text-teal-700 font-semibold italic text-sm leading-relaxed">
                "Sustainable Living for a Resilient Future: Innovating Solutions
                for a Changing World"
              </p>
            </div>

            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
              Diselenggarakan oleh
            </p>
            {/*
              Ganti placeholder di bawah dengan logo sponsor asli:
              <img src={sponsor1} alt="Sponsor 1" className="h-8" />
            */}
            <div className="flex gap-3 flex-wrap">
              {["Sponsor 1", "Sponsor 2", "Sponsor 3"].map((name) => (
                <div
                  key={name}
                  className="h-10 px-4 bg-gray-100 border border-dashed border-gray-300 rounded-lg flex items-center justify-center text-xs text-gray-400 font-semibold"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-gray-700 mb-5">
              Kenapa Harus Ikut?
            </p>
            <div className="flex flex-col gap-4">
              {REASONS.map((reason) => (
                <div
                  key={reason.title}
                  className="flex items-start gap-4 p-4 bg-teal-50 rounded-2xl"
                >
                  <span className="text-2xl mt-0.5">{reason.icon}</span>
                  <div>
                    <p className="font-bold text-gray-800 text-sm mb-0.5">
                      {reason.title}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
