"use client";
import { use, useState } from "react";

import { FormContainer } from "./components/FormContainer";

const INITAL_INFO = {
  Ner: "",
  Ovog: "",
  gmail: "",
  dugaar: "",
  zorilgo: "",
  nas: "",
  hot: "",
};
const validate = (step, from) => {
  const errors = {};
  if (step === 1) {
    if (!from.Ner.trim()) errors.Ner = "neree bichee";
    if (!from.gmail.includes("@")) errors.gmail = "@  baih yostoi";
    if (from.dugaar.length !== 8) errors.dugaar = "8 orontoi bh yostoi";
  }
  if (step === 2) {
    const age = Number(from.nas);
    if (age < 10 || age > 60) errors.nas = "10 aas 60 iin hoorond bich";
    if (!from.zorilgo) errors.zorilgo = " zorilgoo orulnuu";
    if (!from.hot.trim()) errors.hot = "hot oo bich";
  }
  return errors;
};
export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [personalInfo, setPersonalInfo] = useState(INITAL_INFO);
  const [errors, setErrors] = useState({});
  console.log(errors);

  console.log(personalInfo);

  const [isFinished, setIsFinished] = useState(false);
  const handelOnChange = (event) => {
    const { name, value } = event.target;
    const nweInfo = { ...personalInfo, [name]: value };
    setErrors({ ...errors, [name]: "" });
    setPersonalInfo(nweInfo);
  };

  const handelSubmit = (event) => {
    event.preventDefault();
    const newErrors = validate(step, personalInfo);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    if (step === 3) {
      setIsFinished(true);
    } else {
      setStep((prev) => prev + 1);
    }
  };
  return (
    <div className="mx-auto max-w-md px-4 py-8 flex gap-10 flex-col">
      <div>
        <h1 className="text-2xl font-bold">Pinecone-D burtguuleh</h1>
        <p className="mt-1 text-sm text-slate-500">3 alham 2 minute</p>
      </div>
      <form onSubmit={handelSubmit}>
        {isFinished === false ? (
          <FormContainer
            errors={errors}
            step={step}
            personalInfo={personalInfo}
            handelOnChange={handelOnChange}
          />
        ) : (
          <div>
            <div className="bg-white w-full p-10 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center gap-5">
              <div className="text-5xl">🎉</div>

              <h2 className="text-2xl font-bold text-slate-900">
                Баярлалаа {personalInfo.Ner}
              </h2>

              <button
                type="button"
                className="mt-1 px-6 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800  "
              >
                Дахин бөглөх
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
