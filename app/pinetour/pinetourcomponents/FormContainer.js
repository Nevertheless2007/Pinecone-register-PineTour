"use client";

import { useState } from "react";
import FirstStepCard from "./FirstStepCard";
import SecondCart from "./SecondCart";
import ThirdStepCard from "./ThirdStepCard";
import { TOURS } from "./tours";

export const FormContainer = ({ handelChange, personalInfo, resetForm }) => {
  const [step, setStep] = useState(1);

  const handelFormSubmit = (event) => {
    event.preventDefault();
    setStep((prev) => prev + 1);
  };

  const tour = TOURS.filter(
    (t) => String(t.id) === String(personalInfo.tourId),
  )[0];

  if (step === 4) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center flex flex-col items-center">
        <span className="text-5xl mb-3">{tour?.emoji}</span>
        <h2 className="font-bold text-lg text-gray-900">
          Захиалга баталгаажлаа!
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          {personalInfo.ovogNer}, {personalInfo.date}-нд {tour?.name} руу аялна.
        </p>
        <button
          type="button"
          onClick={() => {
            resetForm();
            setStep(1);
          }}
          className="mt-6 border border-gray-200 px-5 py-2 rounded-xl text-xs font-medium text-gray-700 cursor-pointer"
        >
          Шинэ захиалга
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-5">
      {/* 3 алхмын зураас */}
      <div className="grid grid-cols-3 gap-2 text-xs">
        <div>
          <div
            className={`h-1 rounded ${step >= 1 ? "bg-blue-600" : "bg-gray-200"}`}
          />
          <p className="mt-1 font-medium">1. Аялал</p>
        </div>
        <div>
          <div
            className={`h-1 rounded ${step >= 2 ? "bg-blue-600" : "bg-gray-200"}`}
          />
          <p className="mt-1 font-medium">2. Аялагч</p>
        </div>
        <div>
          <div
            className={`h-1 rounded ${step >= 3 ? "bg-blue-600" : "bg-gray-200"}`}
          />
          <p className="mt-1 font-medium">3. Баталгаажуулах</p>
        </div>
      </div>

      {step === 1 && (
        <FirstStepCard
          personalInfo={personalInfo}
          handelFormSubmit={handelFormSubmit}
          handelChange={handelChange}
        />
      )}
      {step === 2 && (
        <SecondCart
          personalInfo={personalInfo}
          handelFormSubmit={handelFormSubmit}
          handelChange={handelChange}
          prevStep={() => setStep(1)}
        />
      )}
      {step === 3 && (
        <ThirdStepCard
          personalInfo={personalInfo}
          prevStep={() => setStep(2)}
          nextStep={() => setStep(4)}
        />
      )}
    </div>
  );
};
