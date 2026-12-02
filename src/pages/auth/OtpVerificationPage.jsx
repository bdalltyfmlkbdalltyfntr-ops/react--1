import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { Mail, ShieldCheck, ArrowLeft } from "lucide-react";
import AuthCard from "../../components/auth/AuthCard";
import PrimaryButton from "../../components/auth/PrimaryButton";

export default function OtpVerificationPage() {
  const navigate = useNavigate();
  const inputsRef = useRef([]);

  const formik = useFormik({
    initialValues: {
      otp: ["", "", "", "", "", ""],
    },
    onSubmit: (values) => {
      const code = values.otp.join("");
      console.log("OTP submitted:", code, values.otp);
      navigate("/auth/reset-password");
    },
  });

  const handleDigitChange = (index, e) => {
    const val = e.target.value.replace(/\D/g, "").slice(-1);
    const nextOtp = [...formik.values.otp];
    nextOtp[index] = val;
    formik.setFieldValue("otp", nextOtp);

    if (val && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !formik.values.otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  return (
    <>
      <div className="flex flex-col items-center text-center gap-2.5">
        <span className="inline-flex items-center px-3 py-1 rounded-pill bg-surface-elevated border border-border-subtle text-xs text-text-secondary">
          Identity Verification
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
          Enter verification code
        </h1>
        <p className="text-sm text-text-secondary max-w-sm">
          We sent a 6-digit confirmation code to your email. Enter it below to verify your identity.
        </p>
      </div>

      <AuthCard>
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
          <div className="flex items-center justify-between bg-surface-input border border-border-subtle rounded-input px-3.5 py-2.5">
            <div className="flex items-center gap-2.5 text-xs text-text-secondary">
              <Mail size={15} className="text-text-muted" />
              <span>alex@example.com</span>
            </div>
            <Link
              to="/auth/forgot-password"
              className="text-xs font-medium text-accent-link hover:underline"
            >
              Change
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
              6-DIGIT SECURITY CODE
            </span>
            <div className="grid grid-cols-6 gap-2">
              {formik.values.otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => (inputsRef.current[idx] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className="h-12 w-full text-center text-base font-semibold bg-surface-input text-text-primary border border-border-subtle rounded-input focus:outline-none focus:border-border-strong transition-colors"
                />
              ))}
            </div>
          </div>

          <div className="bg-surface-input/60 border border-border-subtle rounded-input py-2 px-3 text-center text-xs text-text-secondary">
            Didn&apos;t get a code?{" "}
            <button
              type="button"
              onClick={() => console.log("Resend OTP requested")}
              className="font-semibold text-text-primary hover:underline cursor-pointer"
            >
              Resend in 00:34
            </button>
          </div>

          <PrimaryButton type="submit">
            <ShieldCheck size={16} />
            <span>Verify &amp; Continue →</span>
          </PrimaryButton>
        </form>

        <div className="mt-5 flex justify-center">
          <Link
            to="/auth/forgot-password"
            className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Request Code</span>
          </Link>
        </div>
      </AuthCard>
    </>
  );
}