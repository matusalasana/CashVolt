import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2, Moon, Sun, WalletCards } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useTheme } from "../../context/theme";
import { useAuth, useLogin, useRegister } from "../../hooks/useAuth";
import type { LoginInput, RegisterInput } from "../../types";

type AuthPageMode = "login" | "signup";

type AuthFormValues = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type AuthPageProps = {
  mode: AuthPageMode;
};

const AuthPage = ({ mode }: AuthPageProps) => {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const { data: user, isLoading } = useAuth();
  const { mutate: loginUser, isPending: isLoginPending } = useLogin();
  const { mutate: registerUser, isPending: isRegisterPending } = useRegister();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const isSignup = mode === "signup";
  const isPending = isLoginPending || isRegisterPending;

  const validationSchema = useMemo(
    () =>
      z
        .object({
          fullName: z.string().trim(),
          email: z
            .string()
            .trim()
            .min(1, "Enter your email address.")
            .email("Enter a valid email address."),
          password: z.string().min(6, "Password must be at least 6 characters."),
          confirmPassword: z.string(),
        })
        .superRefine((values, context) => {
          if (!isSignup) return;

          if (!values.fullName) {
            context.addIssue({
              code: z.ZodIssueCode.custom,
              path: ["fullName"],
              message: "Enter your full name.",
            });
          } else if (values.fullName.split(/\s+/).length < 2) {
            context.addIssue({
              code: z.ZodIssueCode.custom,
              path: ["fullName"],
              message: "Enter both your first and last name.",
            });
          }

          if (!values.confirmPassword) {
            context.addIssue({
              code: z.ZodIssueCode.custom,
              path: ["confirmPassword"],
              message: "Confirm your password.",
            });
          } else if (values.confirmPassword !== values.password) {
            context.addIssue({
              code: z.ZodIssueCode.custom,
              path: ["confirmPassword"],
              message: "Passwords do not match.",
            });
          }
        }),
    [isSignup],
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthFormValues>({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = (values: AuthFormValues) => {
    if (!isSignup) {
      const credentials: LoginInput = {
        email: values.email,
        password: values.password,
      };
      loginUser(credentials, {
        onSuccess: () => navigate("/dashboard"),
      });
      return;
    }

    const [firstName = "", ...lastNameParts] = values.fullName.split(/\s+/);
    const accountDetails: RegisterInput = {
      first_name: firstName,
      last_name: lastNameParts.join(" "),
      email: values.email,
      password: values.password,
    };
    registerUser(accountDetails, {
      onSuccess: () => navigate("/login"),
    });
  };

  if (isLoading) {
    return (
      <div className="auth-loading" role="status" aria-label="Loading account">
        <Loader2 className="auth-loading-icon" aria-hidden="true" />
      </div>
    );
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <Link className="auth-brand cv-focus-ring" to="/" aria-label="CashVolt home">
          <span className="auth-brand-mark" aria-hidden="true">
            <WalletCards size={21} strokeWidth={1.8} />
          </span>
          <span>CashVolt</span>
        </Link>
        <p className="auth-aside-note">
          Track your money simply, and see where it goes.
        </p>
      </aside>

      <main className="auth-main">
        <div className="auth-topbar">
          <Link className="auth-brand auth-mobile-brand cv-focus-ring" to="/" aria-label="CashVolt home">
            <span className="auth-brand-mark" aria-hidden="true">
              <WalletCards size={20} strokeWidth={1.8} />
            </span>
            <span>CashVolt</span>
          </Link>
          <button
            className="auth-theme-toggle cv-focus-ring"
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>
        </div>

        <section className="auth-content" aria-labelledby="auth-heading">
          <nav className="auth-tabs" aria-label="Account options">
            <Link
              to="/login"
              className={`auth-tab cv-focus-ring${!isSignup ? " is-active" : ""}`}
              aria-current={!isSignup ? "page" : undefined}
            >
              Log in
            </Link>
            <Link
              to="/signup"
              className={`auth-tab cv-focus-ring${isSignup ? " is-active" : ""}`}
              aria-current={isSignup ? "page" : undefined}
            >
              Create account
            </Link>
          </nav>

          <header className="auth-heading">
            <h1 id="auth-heading">
              {isSignup ? "Create your account" : "Welcome back"}
            </h1>
            <p>
              {isSignup
                ? "Set up your account to start tracking your money."
                : "Log in to your CashVolt account."}
            </p>
          </header>

          <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            {isSignup && (
              <div className="auth-field">
                <label htmlFor="full-name">Full name</label>
                <input
                  id="full-name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Hana Tesfaye"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? "full-name-error" : undefined}
                  className="auth-input cv-focus-ring"
                  {...register("fullName")}
                />
                {errors.fullName && (
                  <p className="auth-field-error" id="full-name-error" role="alert">
                    {errors.fullName.message}
                  </p>
                )}
              </div>
            )}

            <div className="auth-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className="auth-input cv-focus-ring"
                {...register("email")}
              />
              {errors.email && (
                <p className="auth-field-error" id="email-error" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="auth-field">
              <div className="auth-field-heading">
                <label htmlFor="password">Password</label>
                {!isSignup && (
                  <Link
                    className="auth-forgot-link cv-focus-ring"
                    to="/contact"
                    aria-label="Contact support about a forgotten password"
                  >
                    Forgot password?
                  </Link>
                )}
              </div>
              <div className="auth-password-wrap">
                <input
                  id="password"
                  type={passwordVisible ? "text" : "password"}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  placeholder="At least 6 characters"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? "password-error" : undefined}
                  className="auth-input cv-focus-ring"
                  {...register("password")}
                />
                <button
                  className="auth-password-toggle cv-focus-ring"
                  type="button"
                  onClick={() => setPasswordVisible((visible) => !visible)}
                  aria-label={passwordVisible ? "Hide password" : "Show password"}
                  aria-pressed={passwordVisible}
                >
                  {passwordVisible ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="auth-field-error" id="password-error" role="alert">
                  {errors.password.message}
                </p>
              )}
            </div>

            {isSignup && (
              <div className="auth-field">
                <label htmlFor="confirm-password">Confirm password</label>
                <div className="auth-password-wrap">
                  <input
                    id="confirm-password"
                    type={confirmPasswordVisible ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Enter your password again"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={
                      errors.confirmPassword ? "confirm-password-error" : undefined
                    }
                    className="auth-input cv-focus-ring"
                    {...register("confirmPassword")}
                  />
                  <button
                    className="auth-password-toggle cv-focus-ring"
                    type="button"
                    onClick={() =>
                      setConfirmPasswordVisible((visible) => !visible)
                    }
                    aria-label={
                      confirmPasswordVisible
                        ? "Hide confirmation password"
                        : "Show confirmation password"
                    }
                    aria-pressed={confirmPasswordVisible}
                  >
                    {confirmPasswordVisible ? (
                      <EyeOff size={18} aria-hidden="true" />
                    ) : (
                      <Eye size={18} aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p
                    className="auth-field-error"
                    id="confirm-password-error"
                    role="alert"
                  >
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>
            )}

            <button className="auth-submit cv-focus-ring" type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="auth-loading-icon" size={18} aria-hidden="true" />
                  <span>{isSignup ? "Creating account..." : "Logging in..."}</span>
                </>
              ) : (
                isSignup ? "Create account" : "Log in"
              )}
            </button>
          </form>

          <p className="auth-footnote">
            {isSignup ? "Already have an account?" : "New to CashVolt?"}{" "}
            <Link
              to={isSignup ? "/login" : "/signup"}
              className="auth-inline-link cv-focus-ring"
            >
              {isSignup ? "Log in" : "Create account"}
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
};

export default AuthPage;
