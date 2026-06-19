
import { useEffect, useState } from "react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { EyeIcon, EyeOffIcon, Loader2 } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import authService from "../../services/authService";

// ─── Inline SVG icons for social login ───────────────────────────────────────
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M43.611 20.083H42V20H24v8h11.303C33.959 32.657 29.37 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" fill="#FFC107"/>
    <path d="M6.306 14.691l6.571 4.819C14.655 15.108 19.001 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" fill="#FF3D00"/>
    <path d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.349 0-9.919-3.317-11.285-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" fill="#4CAF50"/>
    <path d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" fill="#1976D2"/>
  </svg>
);

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 4C12.954 4 4 12.954 4 24c0 9.954 7.274 18.212 16.812 19.748V29.688h-5.059V24h5.059v-4.391c0-4.993 2.975-7.752 7.527-7.752 2.18 0 4.461.389 4.461.389v4.906h-2.512c-2.475 0-3.247 1.537-3.247 3.113V24h5.529l-.884 5.688H27.04V43.748C36.727 42.212 44 33.954 44 24 44 12.954 35.046 4 24 4z" fill="#1877F2"/>
    <path d="M30.686 29.688L31.57 24h-5.529v-3.734c0-1.576.772-3.113 3.247-3.113h2.512v-4.906s-2.281-.389-4.461-.389c-4.552 0-7.527 2.759-7.527 7.752V24h-5.059v5.688h5.059V43.748a20.12 20.12 0 0 0 6.228 0V29.688h4.645z" fill="white"/>
  </svg>
);

export const SignInPage = (): JSX.Element => {
  const navigate = useNavigate();
  const { login, isAuthenticated, getDashboardRoute } = useAuth();

  // ─── Form state ────────────────────────────────────────────────────────────
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  // ─── UI state ──────────────────────────────────────────────────────────────
  const [loading, setLoading]         = useState(false);
  const [apiError, setApiError]       = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ email?: boolean; password?: boolean }>({});

  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const stay = params.get("stay");
    if (isAuthenticated && stay !== "true") {
      navigate(getDashboardRoute());
    }
  }, [isAuthenticated, getDashboardRoute, navigate, location.search]);

  // ─── Helpers ───────────────────────────────────────────────────────────────
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof typeof fieldErrors]) {
      setFieldErrors((prev) => ({ ...prev, [name]: false }));
    }
    setApiError(null);
  };

  const validate = (): boolean => {
    const errors: typeof fieldErrors = {};
    if (!formData.email.trim())    errors.email    = true;
    if (!formData.password.trim()) errors.password = true;
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const redirectByRole = (role: string) => {
    const routes: Record<string, string> = {
      admin:   "/dashboard/admin",
      teacher: "/dashboard/teacher",
      parent:  "/dashboard/parent",
      student: "/dashboard/student",
    };
    navigate(routes[role] ?? "/dashboard");
  };

  // ─── Submit ────────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setApiError(null);

    try {
      const { token, user } = await authService.login({
        email:    formData.email,
        password: formData.password,
      });
      login(token, user);
      redirectByRole(user.role);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Login failed. Please try again.";
      setApiError(message);
      if (message.toLowerCase().includes("password")) {
        setFieldErrors({ password: true });
      } else if (message.toLowerCase().includes("user") || message.toLowerCase().includes("email")) {
        setFieldErrors({ email: true });
      }
    } finally {
      setLoading(false);
    }
  };

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="flex min-h-screen w-full" style={{ fontFamily: "var(--body-body-font-family)" }}>
      <style>{`
        .signin-input::placeholder {
          font-family: "Noto Sans Arabic", Helvetica;
          font-size: 13px;
          font-weight: 400;
          color: rgba(74, 110, 117, 0.6);
        }
      `}</style>

      {/* ── Left panel — teal gradient ───────────────────────────────────────── */}
      <div
        className="relative hidden lg:flex lg:w-1/2 flex-col justify-between px-14 py-12"
        style={{ background: "linear-gradient(135deg, #10878B 0%, #0a5e61 60%, #073f42 100%)" }}
      >
        {/* Decorative circles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/5" />
          <div className="absolute bottom-10 -right-16 h-96 w-96 rounded-full bg-white/5" />
          <div className="absolute top-1/2 left-1/3 h-48 w-48 rounded-full bg-white/5" />
        </div>

        {/* Logo — increased size */}
        <div className="relative z-10">
          <img
            src="/images/logo_blanc_Qabas.svg"
            alt="Qabas"
            className="h-20 w-auto"
          />
        </div>

        {/* Hero text — uses display & heading tokens */}
        <div className="relative z-10 mb-16">
          <h1
            className="leading-tight text-white"
            style={{
              fontFamily:  "var(--display-font-family)",
              fontSize:    "var(--display-font-size)",
              fontWeight:  "var(--display-font-weight)",
            }}
          >
            Hey, Hello!
          </h1>

          <p
            className="mt-3 text-white/80"
            style={{
              fontFamily: "var(--heading-heading-5-font-family)",
              fontSize:   "var(--heading-heading-5-font-size)",
              fontWeight: "var(--heading-heading-5-font-weight)",
            }}
          >
            Join The Qabas Learning Platform!
          </p>

          <p
            className="mt-4 max-w-sm text-white/60"
            style={{
              fontFamily:  "var(--body-body-font-family)",
              fontSize:    "var(--body-body-font-size)",
              fontWeight:  "var(--body-body-font-weight)",
              lineHeight:  "1.7",
            }}
          >
            We provide all the tools that support your child's Islamic learning
            journey — from Quran to Arabic, all in one place.
          </p>
        </div>
      </div>

      {/* ── Right panel ──────────────────────────────────────────────────────── */}
      <div className="flex w-full flex-col items-center justify-center bg-gray-50 px-5 py-10 lg:w-1/2">

        {/* Mobile logo */}
        <div className="mb-8 lg:hidden">
          <img src="/images/logo_multicolore.svg" alt="Qabas" className="h-14 w-auto" />
        </div>

        {/* Card */}
        <div className="w-full max-w-[420px] rounded-3xl bg-white px-8 py-10 shadow-xl shadow-gray-200/80">

          {/* Card header */}
          <div className="mb-8 text-center">
            <h2
              style={{
                fontFamily: "var(--heading-heading-3-font-family)",
                fontSize:   "var(--heading-heading-3-font-size)",
                fontWeight: "var(--heading-heading-3-font-weight)",
                color:      "#065567",
              }}
            >
              Welcome Back
            </h2>
            <p
              className="mt-2 text-gray-400"
              style={{
                fontFamily: "var(--body-body-font-family)",
                fontSize:   "var(--body-body-font-size)",
                fontWeight: "var(--body-body-font-weight)",
              }}
            >
              Let's get started with your learning journey.
            </p>
          </div>

          {/* API error */}
          {apiError && (
            <div
              className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-red-600"
              style={{ fontFamily: "var(--label-font-family)", fontSize: "var(--label-font-size)", fontWeight: "var(--label-font-weight)" }}
            >
              {apiError}
            </div>
          )}

          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit} noValidate>

            {/* Email */}
            <div>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
                error={fieldErrors.email}
                disabled={loading}
                className="signin-input h-12 rounded-full border-gray-200 bg-gray-50 px-5 text-gray-700"
                style={{
                  fontFamily: "var(--label-font-family)",
                  fontSize:   "var(--label-font-size)",
                  fontWeight: "var(--label-font-weight)",
                } as React.CSSProperties}
              />
              {fieldErrors.email && (
                <p className="mt-1 ml-3 text-xs font-medium text-red-500">
                  Please enter a valid email address.
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  error={fieldErrors.password}
                  disabled={loading}
                  className="signin-input h-12 rounded-full border-gray-200 bg-gray-50 px-5 text-gray-700"
                  style={{
                    fontFamily: "var(--label-font-family)",
                    fontSize:   "var(--label-font-size)",
                    fontWeight: "var(--label-font-weight)",
                  } as React.CSSProperties}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#10878B] transition-colors"
                  tabIndex={-1}
                >
                  {showPassword
                    ? <EyeOffIcon className="h-5 w-5" />
                    : <EyeIcon    className="h-5 w-5" />}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="mt-1 ml-3 text-xs font-medium text-red-500">
                  Please enter your password.
                </p>
              )}
            </div>

            {/* Forgot password */}
            <div className="text-right">
              <Link
                to="/forgot-password"
                className="transition-colors hover:text-[#10878B]"
                style={{
                  fontFamily: "var(--nav-font-family)",
                  fontSize:   "var(--nav-font-size)",
                  fontWeight: "var(--nav-font-weight)",
                  color:      "#9ca3af",
                }}
              >
                Forgot Password?
              </Link>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={loading}
              className="h-12 w-full rounded-full border-none text-white shadow-md transition-all hover:opacity-90 hover:shadow-lg disabled:opacity-60"
              style={{
                backgroundColor: "#10878B",
                fontFamily:      "var(--nav-font-family)",
                fontSize:        "var(--nav-font-size)",
                fontWeight:      "var(--nav-font-weight)",
              }}
            >
              {loading
                ? <Loader2 className="mx-auto h-5 w-5 animate-spin" />
                : "Login"
              }
            </Button>
          </form>

          {/* OR divider */}
          <div className="relative my-6 flex items-center">
            <div className="flex-1 border-t border-gray-200" />
            <span
              className="mx-4 uppercase tracking-widest text-gray-400"
              style={{
                fontFamily: "var(--nav-font-family)",
                fontSize:   "11px",
                fontWeight: "var(--nav-font-weight)",
              }}
            >
              OR
            </span>
            <div className="flex-1 border-t border-gray-200" />
          </div>

          {/* Social buttons */}
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="h-12 w-full rounded-full border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:border-gray-300"
              style={{
                fontFamily: "var(--nav-font-family)",
                fontSize:   "var(--nav-font-size)",
                fontWeight: "var(--nav-font-weight)",
              }}
            >
              <GoogleIcon />
              Google
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-12 w-full rounded-full border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:border-gray-300"
              style={{
                fontFamily: "var(--nav-font-family)",
                fontSize:   "var(--nav-font-size)",
                fontWeight: "var(--nav-font-weight)",
              }}
            >
              <FacebookIcon />
              Facebook
            </Button>
          </div>

          {/* Sign up link */}
          <p
            className="mt-6 text-center text-gray-400"
            style={{
              fontFamily: "var(--body-body-font-family)",
              fontSize:   "var(--body-body-font-size)",
              fontWeight: "var(--body-body-font-weight)",
            }}
          >
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="transition-colors hover:underline"
              style={{
                fontFamily: "var(--nav-font-family)",
                fontWeight: "var(--nav-font-weight)",
                color:      "#10878B",
              }}
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
