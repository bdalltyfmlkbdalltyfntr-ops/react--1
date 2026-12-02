import { Link } from "react-router-dom";
import { useFormik } from "formik";
import { Mail, LogIn } from "lucide-react";
import AuthCard from "../../components/auth/AuthCard";
import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import PrimaryButton from "../../components/auth/PrimaryButton";
import SocialAuthButtons from "../../components/auth/SocialAuthButtons";

export default function LoginPage() {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    onSubmit: (values) => {
      console.log("Login values:", values);
    },
  });

  return (
    <>
      <div className="flex flex-col items-center text-center gap-2.5">
        <span className="inline-flex items-center px-3 py-1 rounded-pill bg-surface-elevated border border-border-subtle text-xs text-text-secondary">
          Secure Sign In
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
          Welcome back
        </h1>
        <p className="text-sm text-text-secondary max-w-sm">
          Sign in to your LinkVault account to access your saved links and collections.
        </p>
      </div>

      <AuthCard>
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
          <AuthInput
            name="email"
            label="EMAIL ADDRESS"
            type="email"
            placeholder="you@example.com"
            icon={Mail}
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            autoComplete="email"
          />

          <PasswordInput
            name="password"
            label="PASSWORD"
            placeholder="••••••••"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            autoComplete="current-password"
            rightLabel={
              <Link
                to="/auth/forgot-password"
                className="text-xs font-medium text-accent-link hover:underline"
              >
                Forgot password?
              </Link>
            }
          />

          <label className="flex items-center gap-2 text-xs text-text-secondary cursor-pointer select-none">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formik.values.rememberMe}
              onChange={formik.handleChange}
              className="w-4 h-4 rounded border-border-subtle bg-surface-input accent-accent-primary cursor-pointer"
            />
            <span>Remember me on this device</span>
          </label>

          <PrimaryButton type="submit">
            <LogIn size={16} />
            <span>Sign In</span>
          </PrimaryButton>
        </form>

        <SocialAuthButtons dividerText="OR CONTINUE WITH" />

        <p className="mt-5 text-center text-xs text-text-secondary">
          Don&apos;t have an account?{" "}
          <Link
            to="/auth/register"
            className="font-semibold text-text-primary hover:underline"
          >
            Create one now →
          </Link>
        </p>
      </AuthCard>
    </>
  );
}