import { TOURS } from "./tours";

export default function ThirdStepCard({ personalInfo, prevStep, nextStep }) {
  const tour = TOURS.filter(
    (t) => String(t.id) === String(personalInfo.tourId),
  )[0];

  return (
    <div className="flex flex-col gap-4">
      <div className="border border-gray-200 rounded-xl p-4 flex flex-col gap-1.5 bg-white">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-500">Аялал</span>
          <button type="button" className="text-xs font-medium text-[#0084d1]">
            Засах
          </button>
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-lg">{tour.emoji}</span>
          <h2 className="font-bold text-gray-900 text-sm">{tour.name}</h2>
        </div>
        <p className="text-xs text-gray-500">Явах өдөр: {personalInfo.date}</p>
      </div>

      <div className="border border-gray-200 rounded-xl p-4 flex flex-col gap-1.5 bg-white">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-500">Аялагч</span>
          <button type="button" className="text-xs font-medium text-[#0084d1]">
            Засах
          </button>
        </div>

        <h2 className="font-bold text-gray-900 text-sm mt-0.5">
          {personalInfo.ovogNer} · {personalInfo.utas}
        </h2>
        <p className="text-xs text-gray-500">{personalInfo.huniiToo} хүн</p>
      </div>

      <div className="bg-[#f8fafc] rounded-xl px-4 py-4 flex items-center justify-between">
        <span className="text-xs text-gray-500">
          {tour.price}₮ × {personalInfo.huniiToo}
        </span>
        <span className="text-lg font-bold text-gray-900">
          {tour.price * personalInfo.huniiToo}₮
        </span>
      </div>

      <div className="flex items-center justify-between mt-2">
        <button
          type="button"
          onClick={prevStep}
          className="px-4 py-2.5 text-xs font-medium text-gray-600 cursor-pointer"
        >
          ← Буцах
        </button>
        <button
          type="button"
          onClick={nextStep}
          className="px-5 py-2.5 text-xs font-medium text-white bg-[#1d63dc] hover:bg-blue-700 rounded-xl cursor-pointer"
        >
          Захиалах ✓
        </button>
      </div>
    </div>
  );
}
