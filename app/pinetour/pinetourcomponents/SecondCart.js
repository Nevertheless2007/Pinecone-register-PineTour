"use client";

import { useState } from "react";

export default function SecondCart({
  personalInfo,
  handelChange,
  handelFormSubmit,
  prevStep,
}) {
  const [errors, setErrors] = useState({});

  const checkAndNext = (event) => {
    event.preventDefault();
    const newErrors = {};

    if (!personalInfo.ovogNer.trim()) {
      newErrors.ovogNer = "Овог нэрээ бичнэ үү";
    }
    if (!personalInfo.utas.trim()) {
      newErrors.utas = "Утасны дугаараа бичнэ үү";
    }
    if (!personalInfo.huniiToo || Number(personalInfo.huniiToo) < 1) {
      newErrors.huniiToo = "Хүний тоо оруулна уу";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      handelFormSubmit(event);
    }
  };

  return (
    <form onSubmit={checkAndNext} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-[#1e293b]">Овог нэр</label>
        <input
          type="text"
          name="ovogNer"
          value={personalInfo.ovogNer}
          onChange={handelChange}
          placeholder="Дорж Бат"
          className="w-full px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded-xl outline-none focus:border-[#2589e8]"
        />
        {errors.ovogNer && (
          <p className="text-red-500 text-xs">{errors.ovogNer}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-[#1e293b]">Утас</label>
        <input
          type="text"
          name="utas"
          value={personalInfo.utas}
          onChange={handelChange}
          placeholder="99##**##"
          className="w-full px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded-xl outline-none focus:border-[#2589e8]"
        />
        {errors.utas && <p className="text-red-500 text-xs">{errors.utas}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-[#1e293b]">
          Хүний тоо
        </label>
        <input
          type="number"
          min="1"
          name="huniiToo"
          value={personalInfo.huniiToo}
          onChange={handelChange}
          placeholder="1"
          className="w-full px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 bg-white border border-gray-200 rounded-xl outline-none focus:border-[#2589e8]"
        />
        {errors.huniiToo && (
          <p className="text-red-500 text-xs">{errors.huniiToo}</p>
        )}
      </div>

      <div className="flex justify-between mt-2">
        <button
          type="button"
          onClick={prevStep}
          className="text-gray-500 text-xs font-medium px-3 py-2 cursor-pointer"
        >
          ← Буцах
        </button>
        <button
          type="submit"
          className="bg-blue-600 text-white text-xs font-medium px-5 py-2.5 rounded-xl cursor-pointer"
        >
          Дараах →
        </button>
      </div>
    </form>
  );
}
