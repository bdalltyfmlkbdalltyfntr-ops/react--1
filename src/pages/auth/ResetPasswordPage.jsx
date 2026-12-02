import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { Mail, KeyRound, CheckCircle2 } from "lucide-react";
import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import PrimaryButton from "../../components/auth/PrimaryButton";

export default function ResetPasswordPage() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "alex@example.com",
      newPassword: "",
      confirmPassword: "",
    },
    onSubmit: (values) => {
      console.log("Reset password values:", values);
      navigate("/auth/login");
    },
  });

  return (
    <>
      <div className="flex flex-col items-center text-center gap-2.5">
        <span className="inline-flex items-center px-3 py-1 rounded-pill bg-surface-elevated border border-border-subtle text-xs text-text-secondary">
          Security Verification
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
          Reset Your Password
        </h1>
        <p className="text-sm text-text-secondary max-w-sm">
          Enter your 6-digit OTP code and choose a new secure password for your vault.
        </p>
      </div>

      <AuthCard>
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
          <AuthInput
            name="email"
            type="email"
            icon={Mail}
            value={formik.values.email}
            onChange={formik.handleChange}
            disabled
            rightAddon={
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-pill bg-accent-success-bg text-accent-success text-[11px] font-medium">
                <CheckCircle2 size={12} />
                <span>Verified Email</span>
              </span>
            }
          />

          <PasswordInput
            name="newPassword"
            label="NEW PASSWORD"
            placeholder="At least 8 characters"
            value={formik.values.newPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            autoComplete="new-password"
          />

          <PasswordInput
            name="confirmPassword"
            label="CONFIRM NEW PASSWORD"
            placeholder="Repeat your new password"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            autoComplete="new-password"
          />

          <PrimaryButton type="submit">
            <KeyRound size={15} />
            <span>Reset Password</span>
          </PrimaryButton>
        </form>

        <p className="mt-5 text-center text-xs text-text-secondary">
          Remember your credentials?{" "}
          <Link
            to="/auth/login"
            className="font-semibold text-text-primary hover:underline"
          >
            Sign in
          </Link>
        </p>
      </AuthCard>
    </>
  );
}