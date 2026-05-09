import { useState } from "react";
import { FAQ_ITEMS } from "../data";
import type { FAQItem } from "../types";

function FAQAccordion({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="bg-white rounded-2xl border border-teal-100 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 text-left text-sm font-semibold text-gray-800 hover:bg-teal-50 transition-colors"
      >
        <span>{item.question}</span>
        <span className="ml-4 flex-shrink-0 text-teal-600 text-xl leading-none">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {isOpen && (
        <div className="px-6 pt-3 pb-5 text-sm text-gray-500 leading-relaxed border-t border-teal-50">
          {item.answer}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="py-24 px-6"
      style={{
        background: "linear-gradient(180deg, #f0faf6 0%, #e0f5ee 100%)",
      }}
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block bg-teal-600 text-white text-xs font-bold px-4 py-1 rounded-full mb-4">
            FAQ
          </span>
          <h2 className="text-4xl font-extrabold text-gray-800 mb-2">
            Pertanyaan yang Sering Ditanyakan
          </h2>
          <p className="text-sm text-gray-500">
            Temukan jawaban untuk pertanyaan populer seputar NEXT UP.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item, i) => (
            <FAQAccordion
              key={item.question}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => handleToggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
