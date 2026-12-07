"use client";
export default function FirstSteoCart({ handelOnChange, errors }) {
  return (
    <div className="bg-white w-[480px] p-8 rounded-2xl shadow-sm border border-slate-100 flex justify-center items-center">
      <div className="flex gap-5 flex-col w-full">
        <div className="mb-1">
          <p className="text-sm font-medium text-slate-600 mb-2">
            Алхам 1 / 3 · Холбоо барих
          </p>
          <div className="w-full h-1.5 bg-slate-200 rounded-full ">
            <div className="w-1/3 h-full bg-emerald-500 rounded-full"></div>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-1/2">
            <h1 className="text-sm font-medium text-slate-700 mb-1.5">Нэр</h1>
            <input
              name="Ner"
              onChange={handelOnChange}
              placeholder="Gan-Erdene"
              className="border border-slate-200 rounded-xl h-[48px] w-full px-3.5 text-sm outline-none  placeholder:text-slate-400"
              type="text"
            />
            {errors && <span className="text-red-600">{errors.Ner}</span>}
          </div>
          <div className="w-1/2">
            <h1 className="text-sm font-medium text-slate-700 mb-1.5">Овог</h1>
            <input
              name="Ovog"
              onChange={handelOnChange}
              placeholder="Nasanjargal"
              className="border border-slate-200 rounded-xl h-[48px] w-full px-3.5 text-sm outline-none  placeholder:text-slate-400"
              type="text"
            />
          </div>
        </div>

        <div>
          <div>
            <h1 className="text-sm font-medium text-slate-700 mb-1.5">Имэйл</h1>
            <input
              name="gmail"
              onChange={handelOnChange}
              placeholder="Gmail"
              className="border border-slate-200 rounded-xl h-[48px] w-full px-3.5 text-sm outline-none  placeholder:text-slate-400"
              type="email"
            />
            {errors && <span className="text-red-600">{errors.gmail}</span>}
          </div>
        </div>

        <div>
          <div>
            <h1 className="text-sm font-medium text-slate-700 mb-1.5">Утас</h1>
            <input
              name="dugaar"
              onChange={handelOnChange}
              placeholder="Utasnii dugaar"
              className="border border-slate-200 rounded-xl h-[48px] w-full px-3.5 text-sm outline-none  placeholder:text-slate-400"
              type="number"
            />
            {errors && <span className="text-red-600">{errors.dugaar}</span>}
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button className="h-[48px] w-[140px] bg-emerald-600  text-white font-medium text-sm rounded-xl transition ">
            Дараах →
          </button>
        </div>
      </div>
    </div>
  );
}
