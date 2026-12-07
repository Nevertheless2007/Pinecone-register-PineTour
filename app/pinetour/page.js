"use client";

import { useState } from "react";
import { FormContainer } from "./pinetourcomponents/FormContainer";

const INITIAL_INFO = {
  tourId: "",
  date: "",
  ovogNer: "",
  huniiToo: "1",
  utas: "",
};

export default function PineTour() {
  const [personalInfo, setPersonalInfo] = useState(INITIAL_INFO);

  const handelChange = (event) => {
    const { name, value } = event.target;
    setPersonalInfo((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center flex-col gap-6 font-sans py-10">
      <div className="w-[460px] flex flex-col gap-5">
        <div>
          <h1 className="font-bold text-2xl">✈️ PineTour захиалга</h1>
          <p className="text-gray-400 text-xs">
            Аяллаа сонгоод 3 алхамаар захиал
          </p>
        </div>

        <FormContainer
          personalInfo={personalInfo}
          handelChange={handelChange}
          resetForm={() => setPersonalInfo(INITIAL_INFO)}
        />
      </div>
    </div>
  );
}
