import { TIMELINE_ITEMS } from "../data";
import type { TimelineItem } from "../types";

function TimelineCard({ item }: { item: TimelineItem }) {
  return (
    <div
      className={`relative flex items-center ${
        item.side === "right" ? "flex-row-reverse" : ""
      }`}
    >
      {/* Dot */}
      <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-teal-500 border-4 border-white shadow z-10" />

      {/* Card */}
      <div className="w-5/12">
        <div className="bg-white rounded-2xl border border-teal-100 shadow-sm p-4">
          <p className="text-xs font-bold text-teal-600 mb-1">{item.date}</p>
          <p className="text-sm font-bold text-gray-800">{item.title}</p>
          <p className="text-xs text-gray-400 mt-1 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>

      <div className="w-5/12" />
    </div>
  );
}

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="py-24 px-6"
      style={{
        background: "linear-gradient(180deg, #f0faf6 0%, #e0f5ee 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto text-center mb-14">
        <span className="inline-block bg-teal-600 text-white text-xs font-bold px-4 py-1 rounded-full mb-4">
          Timeline
        </span>
        <h2 className="text-4xl font-extrabold text-gray-800 mb-2">
          Jadwal Kegiatan
        </h2>
        <p className="text-sm text-gray-500">
          Rangkaian acara NEXT UP dari pendaftaran hingga pengumuman pemenang.
        </p>
      </div>

      <div className="relative max-w-3xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-teal-200 -translate-x-1/2" />

        <div className="flex flex-col gap-10">
          {TIMELINE_ITEMS.map((item) => (
            <TimelineCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
