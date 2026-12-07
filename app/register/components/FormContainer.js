import FirstSteoCart from "./FirstSteoCart";
import SecondStepCart from "./SecondStepCart";
import ThirdSteoCart from "./ThirdStepCart";

export const FormContainer = ({
  step,
  handelOnChange,
  personalInfo,
  errors,
}) => {
  console.log(personalInfo);

  return (
    <div>
      {step === 1 && (
        <FirstSteoCart
          errors={errors}
          handelOnChange={handelOnChange}
          personalInfo={personalInfo}
        />
      )}
      {step === 2 && (
        <SecondStepCart
          errors={errors}
          handelOnChange={handelOnChange}
          personalInfo={personalInfo}
        />
      )}
      {step === 3 && (
        <ThirdSteoCart
          errors={errors}
          handelOnChange={handelOnChange}
          personalInfo={personalInfo}
        />
      )}
    </div>
  );
};
