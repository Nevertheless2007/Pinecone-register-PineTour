export default function SecondStepCart({ handelOnChange, errors }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-6">
      <div>
        <p className="text-sm font-medium text-slate-600 mb-2">
          Алхам 2 / 3 · Таны тухай
        </p>
        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div className="w-2/3 h-full bg-emerald-600 rounded-full"></div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">Нас</label>
          <input
            type="number"
            name="nas"
            placeholder="17"
            onChange={handelOnChange}
            className="border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-emerald-600"
          />
          {errors && <span className="text-red-600">{errors.nas}</span>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">Хот</label>
          <input
            type="text"
            name="hot"
            placeholder="Улаанбаатар"
            onChange={handelOnChange}
            className="border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none"
          />
          {errors && <span className="text-red-600">{errors.hot}</span>}
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        <label className="text-sm font-medium text-slate-700">Зорилго</label>

        <label className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 py-3 cursor-pointer ">
          <input
            type="radio"
            name="zorilgo"
            value="💼 Програмист болох"
            onChange={handelOnChange}
            className="accent-emerald-600"
          />
          {errors && <span className="text-red-600">{errors.zorilgo}</span>}

          <span className="text-sm">💼 Програмист болох</span>
        </label>

        <label className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 py-3 ">
          <input
            type="radio"
            name="zorilgo"
            value="🚀 Өөрийн бизнес эхлүүлэх"
            onChange={handelOnChange}
            className="accent-emerald-600"
          />
          {errors && <span className="text-red-600">{errors.zorilgo}</span>}

          <span className="text-sm">🚀 Өөрийн бизнес эхлүүлэх</span>
        </label>

        <label className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 py-3 ">
          <input
            type="radio"
            name="zorilgo"
            value="🎮 Сонирхлоороо"
            onChange={handelOnChange}
            className="accent-emerald-600"
          />
          {errors && <span className="text-red-600">{errors.zorilgo}</span>}

          <span className="text-sm">🎮 Сонирхлоороо</span>
        </label>
      </div>

      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          className="text-sm font-medium text-slate-600 px-3 py-2"
        >
          ← Буцах
        </button>

        <button
          type="submit"
          className="bg-emerald-600  text-white text-sm font-medium px-6 py-2.5 rounded-xl "
        >
          Дараах →
        </button>
      </div>
    </div>
  );
}
