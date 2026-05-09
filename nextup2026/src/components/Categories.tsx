import { CATEGORIES } from "../data";
import type { Category } from "../types";

function CategoryCard({
  category,
  index,
}: {
  category: Category;
  index: number;
}) {
  return (
    <div className="flex items-start gap-5 p-6 bg-teal-50 rounded-2xl border border-teal-100 hover:shadow-md transition-shadow">
      {/*
        Ganti placeholder ini dengan gambar ikon kategori:
        <img src={category.iconSrc} alt={category.title} className="w-20 h-20 rounded-xl flex-shrink-0 object-contain" />
      */}
      <div className="w-20 h-20 flex-shrink-0 rounded-xl bg-white/70 border-2 border-dashed border-teal-300 flex flex-col items-center justify-center text-teal-400 text-xs font-semibold gap-1">
        <span className="text-lg">🖼️</span>
        <span>Icon {index + 1}</span>
      </div>

      <div className="flex-1">
        <h3 className="font-bold text-gray-800 mb-1.5">{category.title}</h3>
        <p className="text-sm text-gray-500 mb-4 leading-relaxed">
          {category.description}
        </p>
        <div className="flex gap-2">
          <a
            href="#"
            className="bg-teal-600 text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-teal-700 transition-colors"
          >
            Daftar Sekarang
          </a>
          <a
            href="#"
            className="border border-teal-600 text-teal-700 text-xs font-semibold px-4 py-2 rounded-full hover:bg-teal-50 transition-colors"
          >
            Lihat Guidebook
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Categories() {
  return (
    <section id="pendaftaran" className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <span className="inline-block bg-teal-100 text-teal-700 text-xs font-bold px-4 py-1 rounded-full mb-4">
          Pendaftaran
        </span>
        <h2 className="text-4xl font-extrabold text-gray-800 mb-2">
          Kategori Lomba
        </h2>
        <p className="text-sm text-gray-500">
          Pilih lomba yang ingin kamu ikuti. Pendaftaran terbuka, jangan sampai
          ketinggalan!
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-5">
        {CATEGORIES.map((cat, i) => (
          <CategoryCard key={cat.title} category={cat} index={i} />
        ))}
      </div>
    </section>
  );
}
