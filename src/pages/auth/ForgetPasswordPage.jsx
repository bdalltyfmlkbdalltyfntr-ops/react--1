import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { Mail, Send, ArrowLeft } from "lucide-react";
import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import PrimaryButton from "../../components/auth/PrimaryButton";

export default function ForgetPasswordPage() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    onSubmit: (values) => {
      console.log("Forget password values:", values);
      navigate("/auth/otp");
    },
  });

  return (
    <>
      <div className="flex flex-col items-center text-center gap-2.5">
        <span className="inline-flex items-center px-3 py-1 rounded-pill bg-surface-elevated border border-border-subtle text-xs text-text-secondary">
          Password Recovery
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
          Reset your password
        </h1>
        <p className="text-sm text-text-secondary max-w-sm">
          Forgot your password? Enter your email address and we will send you a 6-digit verification code to reset it.
        </p>
      </div>

      <AuthCard>
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
          <AuthInput
            name="email"
            label="REGISTERED EMAIL"
            type="email"
            placeholder="you@domain.com"
            icon={Mail}
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            autoComplete="email"
          />

          <PrimaryButton type="submit">
            <Send size={15} />
            <span>Send Verification Code →</span>
          </PrimaryButton>
        </form>

        <div className="mt-5 flex justify-center">
          <Link
            to="/auth/login"
            className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Sign in</span>
          </Link>
        </div>
      </AuthCard>
    </>
  );
}