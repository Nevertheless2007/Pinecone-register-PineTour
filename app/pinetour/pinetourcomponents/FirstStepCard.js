"use client";

import { useState } from "react";
import { TOURS } from "./tours";

export default function FirstStepCard({
  personalInfo,
  handelChange,
  handelFormSubmit,
}) {
  const [errors, setErrors] = useState({});

  const checkAndNext = (event) => {
    event.preventDefault();
    const newErrors = {};

    if (!personalInfo.tourId) {
      newErrors.tourId = "Аяллаа сонгоно уу";
    }
    if (!personalInfo.date) {
      newErrors.date = "Явах өдрөө сонгоно уу";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      handelFormSubmit(event);
    }
  };

  return (
    <form onSubmit={checkAndNext} className="flex flex-col gap-4">
      <p className="text-xs font-bold text-gray-700">Аялал</p>

      {TOURS.map((tour, index) => {
        const isChecked = String(tour.id) === String(personalInfo.tourId);

        return (
          <label
            key={index}
            className={`flex items-center gap-4 border rounded-xl px-4 py-3 cursor-pointer transition-all ${
              isChecked
                ? "border-[#0084d1] bg-[#f0f9ff]/60 ring-1 ring-[#0084d1]"
                : "border-slate-200 bg-white"
            }`}
          >
            <input
              type="radio"
              name="tourId"
              value={tour.id}
              className="w-4 h-4 accent-[#0084d1]"
              checked={isChecked}
              onChange={handelChange}
            />
            <span className="text-3xl">{tour.emoji}</span>
            <div>
              <h2 className="font-bold text-sm">{tour.name}</h2>
              <div className="flex gap-2 text-gray-400 text-xs">
                <span>{tour.duration} хоног</span>
                <span>·</span>
                <span>{tour.price}₮</span>
              </div>
            </div>
          </label>
        );
      })}
      {errors.tourId && <p className="text-red-500 text-xs">{errors.tourId}</p>}

      <div>
        <p className="text-gray-700 text-xs pb-1.5 font-bold">Явах өдөр</p>
        <input
          type="date"
          name="date"
          value={personalInfo.date}
          onChange={handelChange}
          className="border w-full border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none"
        />
        {errors.date && (
          <p className="text-red-500 text-xs mt-1">{errors.date}</p>
        )}
      </div>

      <div className="flex justify-end mt-2">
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
