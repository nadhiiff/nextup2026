import { CONTACT_ITEMS } from "../data";
import type { ContactItem } from "../types";

function ContactCard({ item }: { item: ContactItem }) {
  return (
    <div className="flex flex-col items-center gap-3 p-6 bg-teal-50 rounded-2xl border border-teal-100">
      {/*
        Ganti placeholder ini dengan ikon asli:
        <img src={item.iconSrc} alt={item.label} className="w-14 h-14" />
      */}
      <div className="w-14 h-14 rounded-full bg-white/70 border-2 border-dashed border-teal-300 flex items-center justify-center text-teal-400 text-lg">
        🖼️
      </div>
      <p className="font-bold text-gray-800 text-sm">{item.label}</p>
      <p className="text-teal-600 text-sm text-center">{item.value}</p>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-2">
          Hubungi Kami
        </h2>
        <p className="text-sm text-gray-500 mb-12">
          Punya pertanyaan? Jangan ragu untuk menghubungi tim panitia NEXT UP.
        </p>

        <div className="grid md:grid-cols-3 gap-5">
          {CONTACT_ITEMS.map((item) => (
            <ContactCard key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
