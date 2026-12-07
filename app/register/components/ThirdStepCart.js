export default function ThirdSteoCart({ personalInfo }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-5">
      <div>
        <p className="text-sm font-medium text-slate-600 mb-2">
          Алхам 3 / 3 · Шалгах
        </p>
        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div className="w-full h-full bg-emerald-600 rounded-full"></div>
        </div>
      </div>

      <div className="border border-slate-200 rounded-2xl p-4 flex flex-col gap-2">
        <p className="font-semibold text-slate-900">{personalInfo.Ner}</p>
        <p className="text-sm text-slate-600 flex flex-wrap items-center gap-1.5">
          <span>📧 {personalInfo.gmail}</span>
          <span>·</span>
          <span>📞 {personalInfo.dugaar}</span>
        </p>
      </div>

      <div className="border border-slate-200 rounded-2xl p-4 flex flex-col gap-2">
        <p className="font-semibold text-slate-900">{personalInfo.zorilgo}</p>
        <p className="text-sm text-slate-600 flex flex-wrap items-center gap-1.5">
          <span>🎂 {personalInfo.nas}</span>
          <span>·</span>
          <span>📍 {personalInfo.hot}</span>
        </p>
      </div>

      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2"
        >
          ← Буцах
        </button>

        <button
          type="submit"
          className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-6 py-2.5 rounded-xl transition"
        >
          Илгээх ✓
        </button>
      </div>
    </div>
  );
}
