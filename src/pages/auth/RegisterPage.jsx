import { Link } from "react-router-dom";
import { useFormik } from "formik";
import { User, Mail, UserPlus } from "lucide-react";
import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import PrimaryButton from "../../components/auth/PrimaryButton";
import SocialAuthButtons from "../../components/auth/SocialAuthButtons";

export default function RegisterPage() {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      agreeTerms: false,
    },
    onSubmit: (values) => {
      console.log("Register values:", values);
    },
  });

  return (
    <>
      <div className="flex flex-col items-center text-center gap-2.5">
        <span className="inline-flex items-center px-3 py-1 rounded-pill bg-surface-elevated border border-border-subtle text-xs text-text-secondary">
          Free Vault Account
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
          Create your account
        </h1>
        <p className="text-sm text-text-secondary max-w-sm">
          Join LinkVault to store, tag, and organize all your essential bookmarks in one secure vault.
        </p>
      </div>

      <AuthCard>
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
          <AuthInput
            name="fullName"
            label="FULL NAME"
            type="text"
            placeholder="Sarah Connor"
            icon={User}
            value={formik.values.fullName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            autoComplete="name"
          />

          <AuthInput
            name="email"
            label="EMAIL ADDRESS"
            type="email"
            placeholder="you@domain.com"
            icon={Mail}
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            autoComplete="email"
          />

          <PasswordInput
            name="password"
            label="PASSWORD"
            placeholder="At least 8 characters"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            autoComplete="new-password"
          />

          <PasswordInput
            name="confirmPassword"
            label="CONFIRM PASSWORD"
            placeholder="Repeat your password"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            autoComplete="new-password"
          />

          <label className="flex items-center gap-2 text-xs text-text-secondary cursor-pointer select-none">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formik.values.agreeTerms}
              onChange={formik.handleChange}
              className="w-4 h-4 rounded border-border-subtle bg-surface-input accent-accent-primary cursor-pointer"
            />
            <span>
              I agree to LinkVault&apos;s{" "}
              <span className="underline text-text-primary">Terms of Service</span>{" "}
              and{" "}
              <span className="underline text-text-primary">Privacy Policy</span>
            </span>
          </label>

          <PrimaryButton type="submit">
            <UserPlus size={16} />
            <span>Create Account</span>
          </PrimaryButton>
        </form>

        <SocialAuthButtons dividerText="OR SIGN UP WITH" />

        <p className="mt-5 text-center text-xs text-text-secondary">
          Already have an account?{" "}
          <Link
            to="/auth/login"
            className="font-semibold text-text-primary hover:underline"
          >
            Sign in →
          </Link>
        </p>
      </AuthCard>
    </>
  );
}