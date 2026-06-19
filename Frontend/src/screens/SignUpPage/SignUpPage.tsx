
import { useState } from "react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { EyeIcon, EyeOffIcon, ArrowRight, Loader2, User, Mail, Lock, Phone, Globe } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/authService";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormData {
  nom:         string;
  prenom:      string;
  email:       string;
  telephone:   string;
  nationality: string;
  password:    string;
}

type FieldErrors = Partial<Record<keyof FormData, string>>;

// ─── Component ────────────────────────────────────────────────────────────────

export const SignUpPage = (): JSX.Element => {
  const navigate = useNavigate();

  // ─── Form state ────────────────────────────────────────────────────────────
  const [formData, setFormData] = useState<FormData>({
    nom:         "",
    prenom:      "",
    email:       "",
    telephone:   "",
    nationality: "",
    password:    "",
  });

  const [showPassword, setShowPassword] = useState(false);

  // ─── UI state ──────────────────────────────────────────────────────────────
  const [loading, setLoading]         = useState(false);
  const [apiError, setApiError]       = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [successMsg, setSuccessMsg]   = useState<string | null>(null);

  // ─── Helpers ───────────────────────────────────────────────────────────────
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof FormData]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setApiError(null);
  };

  const validate = (): boolean => {
    const errors: FieldErrors = {};

    if (!formData.nom.trim())         errors.nom         = "Last name is required.";
    if (!formData.prenom.trim())      errors.prenom      = "First name is required.";
    if (!formData.email.trim())       errors.email       = "Email address is required.";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
                                      errors.email       = "Please enter a valid email address.";
    if (!formData.telephone.trim())   errors.telephone   = "Phone number is required.";
    if (!formData.nationality.trim()) errors.nationality = "Nationality is required.";
    if (!formData.password.trim())    errors.password    = "Password is required.";
    else if (formData.password.length < 6)
                                      errors.password    = "Password must be at least 6 characters.";

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // ─── Submit ────────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setApiError(null);

    try {
      const { message } = await authService.signUp({
        nom:         formData.nom,
        prenom:      formData.prenom,
        email:       formData.email,
        telephone:   formData.telephone,
        nationality: formData.nationality,
        password:    formData.password,
      });

      setSuccessMsg(message || "Account created successfully!");
      setTimeout(() => navigate("/signin"), 1800);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Sign up failed. Please try again.";
      setApiError(message);
      if (message.toLowerCase().includes("email")) {
        setFieldErrors((prev) => ({ ...prev, email: message }));
      }
    } finally {
      setLoading(false);
    }
  };

  // ─── Shared input className ────────────────────────────────────────────────
  const inputCls = "signup-input h-12 rounded-full border-gray-200 bg-gray-50 pr-5 text-gray-700";

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="flex min-h-screen w-full" style={{ fontFamily: "var(--body-body-font-family)" }}>

      {/* Placeholder style — Noto Sans Arabic 13px regular #4A6E75 @60% */}
      <style>{`
        .signup-input::placeholder {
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

        {/* Logo */}
        <div className="relative z-10">
          <img src="/images/logo_blanc_Qabas.svg" alt="Qabas" className="h-20 w-auto" />
        </div>

        {/* Hero text */}
        <div className="relative z-10 mb-16">
          <h1
            className="leading-tight text-white"
            style={{
              fontFamily: "var(--display-font-family)",
              fontSize:   "var(--display-font-size)",
              fontWeight: "var(--display-font-weight)",
            }}
          >
            Join Us!
          </h1>

          <p
            className="mt-3 text-white/80"
            style={{
              fontFamily: "var(--heading-heading-5-font-family)",
              fontSize:   "var(--heading-heading-5-font-size)",
              fontWeight: "var(--heading-heading-5-font-weight)",
            }}
          >
            Start your Islamic learning journey today.
          </p>

          <p
            className="mt-4 max-w-sm text-white/60"
            style={{
              fontFamily: "var(--body-body-font-family)",
              fontSize:   "var(--body-body-font-size)",
              fontWeight: "var(--body-body-font-weight)",
              lineHeight: "1.7",
            }}
          >
            Create your free account and give your child access to Quran,
            Arabic, and Islamic education — all in one platform.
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
          <div className="mb-7 text-center">
            <h2
              style={{
                fontFamily: "var(--heading-heading-3-font-family)",
                fontSize:   "var(--heading-heading-3-font-size)",
                fontWeight: "var(--heading-heading-3-font-weight)",
                color:      "#065567",
              }}
            >
              Create Your Account
            </h2>
            <p
              className="mt-2 text-gray-400"
              style={{
                fontFamily: "var(--body-body-font-family)",
                fontSize:   "var(--body-body-font-size)",
                fontWeight: "var(--body-body-font-weight)",
              }}
            >
              Already have an account?{" "}
              <Link
                to="/signin"
                className="transition-colors hover:underline"
                style={{
                  fontFamily: "var(--nav-font-family)",
                  fontWeight: "var(--nav-font-weight)",
                  color:      "#10878B",
                }}
              >
                Sign In
              </Link>
            </p>
          </div>

          {/* Success banner */}
          {successMsg && (
            <div
              className="mb-5 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-green-700"
              style={{ fontFamily: "var(--label-font-family)", fontSize: "var(--label-font-size)", fontWeight: "var(--label-font-weight)" }}
            >
              {successMsg} Redirecting to sign in…
            </div>
          )}

          {/* API error */}
          {apiError && !fieldErrors.email && (
            <div
              className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-red-600"
              style={{ fontFamily: "var(--label-font-family)", fontSize: "var(--label-font-size)", fontWeight: "var(--label-font-weight)" }}
            >
              {apiError}
            </div>
          )}

          {/* ── Form ─────────────────────────────────────────────────────────── */}
          <form className="space-y-4" onSubmit={handleSubmit} noValidate>

            {/* First Name + Last Name */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="relative">
                  <Input
                    type="text"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleChange}
                    placeholder="First name"
                    error={Boolean(fieldErrors.prenom)}
                    disabled={loading}
                    className={`${inputCls} pl-11`}
                    style={{
                      fontFamily: "var(--label-font-family)",
                      fontSize:   "var(--label-font-size)",
                      fontWeight: "var(--label-font-weight)",
                    } as React.CSSProperties}
                  />
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color: "rgba(74,110,117,0.5)" }} />
                </div>
                {fieldErrors.prenom && (
                  <p className="mt-1 ml-3 text-xs font-medium text-red-500">{fieldErrors.prenom}</p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    placeholder="Last name"
                    error={Boolean(fieldErrors.nom)}
                    disabled={loading}
                    className={`${inputCls} pl-11`}
                    style={{
                      fontFamily: "var(--label-font-family)",
                      fontSize:   "var(--label-font-size)",
                      fontWeight: "var(--label-font-weight)",
                    } as React.CSSProperties}
                  />
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color: "rgba(74,110,117,0.5)" }} />
                </div>
                {fieldErrors.nom && (
                  <p className="mt-1 ml-3 text-xs font-medium text-red-500">{fieldErrors.nom}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <div className="relative">
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email address"
                  error={Boolean(fieldErrors.email)}
                  disabled={loading}
                  className={`${inputCls} pl-11`}
                  style={{
                    fontFamily: "var(--label-font-family)",
                    fontSize:   "var(--label-font-size)",
                    fontWeight: "var(--label-font-weight)",
                  } as React.CSSProperties}
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color: "rgba(74,110,117,0.5)" }} />
              </div>
              {fieldErrors.email && (
                <p className="mt-1 ml-3 text-xs font-medium text-red-500">{fieldErrors.email}</p>
              )}
            </div>

            {/* Phone + Nationality */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="relative">
                  <Input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    placeholder="+216 00 000 000"
                    error={Boolean(fieldErrors.telephone)}
                    disabled={loading}
                    className={`${inputCls} pl-11`}
                    style={{
                      fontFamily: "var(--label-font-family)",
                      fontSize:   "var(--label-font-size)",
                      fontWeight: "var(--label-font-weight)",
                    } as React.CSSProperties}
                  />
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color: "rgba(74,110,117,0.5)" }} />
                </div>
                {fieldErrors.telephone && (
                  <p className="mt-1 ml-3 text-xs font-medium text-red-500">{fieldErrors.telephone}</p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Input
                    type="text"
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleChange}
                    placeholder="Nationality"
                    error={Boolean(fieldErrors.nationality)}
                    disabled={loading}
                    className={`${inputCls} pl-11`}
                    style={{
                      fontFamily: "var(--label-font-family)",
                      fontSize:   "var(--label-font-size)",
                      fontWeight: "var(--label-font-weight)",
                    } as React.CSSProperties}
                  />
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color: "rgba(74,110,117,0.5)" }} />
                </div>
                {fieldErrors.nationality && (
                  <p className="mt-1 ml-3 text-xs font-medium text-red-500">{fieldErrors.nationality}</p>
                )}
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a strong password"
                  error={Boolean(fieldErrors.password)}
                  disabled={loading}
                  className={`${inputCls} pl-11 pr-12`}
                  style={{
                    fontFamily: "var(--label-font-family)",
                    fontSize:   "var(--label-font-size)",
                    fontWeight: "var(--label-font-weight)",
                  } as React.CSSProperties}
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color: "rgba(74,110,117,0.5)" }} />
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
                <p className="mt-1 ml-3 text-xs font-medium text-red-500">{fieldErrors.password}</p>
              )}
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
              {loading ? (
                <Loader2 className="mx-auto h-5 w-5 animate-spin" />
              ) : (
                <>
                  <span className="flex-1 text-center">Create Account</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
