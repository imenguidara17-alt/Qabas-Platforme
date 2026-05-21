import { useState } from "react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { EyeIcon, EyeOffIcon, ArrowRight, Loader2, User, Mail, Lock, Phone, Globe } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import  authService from "../../services/authService";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FormData {
  nom:         string; // Last name  — backend field name
  prenom:      string; // First name — backend field name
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
    // Clear the field-level error as the user types
    if (fieldErrors[name as keyof FormData]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setApiError(null);
  };

  /** Client-side validation. Returns true when all fields pass. */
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
      // POST /api/auth/signup → { model, message }
      const { message } = await authService.signUp({
        nom:         formData.nom,
        prenom:      formData.prenom,
        email:       formData.email,
        telephone:   formData.telephone,
        nationality: formData.nationality,
        password:    formData.password,
      });

      setSuccessMsg(message || "Account created successfully!");

      // Give the user a moment to read the message, then redirect
      setTimeout(() => navigate("/signin"), 1800);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Sign up failed. Please try again.";
      setApiError(message);

      // Surface "Email already in use" directly on the email field
      if (message.toLowerCase().includes("email")) {
        setFieldErrors((prev) => ({ ...prev, email: message }));
      }
    } finally {
      setLoading(false);
    }
  };

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="flex min-h-screen w-full bg-white font-body-body">

      {/* Left column — illustration */}
      <div className="relative hidden w-1/2 lg:block">
        <img
          src="/images/signin-illustration.png"
          alt="Kids Learning Arabic"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-tealed/15 mix-blend-multiply" />
      </div>

      {/* Right column — form */}
      <div className="flex w-full flex-col justify-center px-8 py-12 lg:w-1/2 lg:px-[100px]">

        {/* Header */}
        <div className="mb-8 text-left">
          <div className="relative mb-2 inline-block">
            <div className="absolute -left-5 top-0 flex h-5 w-6 pointer-events-none">
              <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-secondary-coral" />
              <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-secondary-coral" />
              <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-secondary-coral" />
            </div>
            <h4 className="font-nunito text-secondary-coral text-sm font-black uppercase tracking-widest">
              Join the Adventure
            </h4>
          </div>
          <h1 className="font-nunito text-tealed text-4xl lg:text-5xl font-black leading-tight">
            Create Your Account
          </h1>
          <p className="font-noto-arabic text-slategray mt-3 text-lg">
            Already have an account?{" "}
            <Link to="/signin" className="font-bold text-secondary-coral hover:underline">
              Log in here
            </Link>
          </p>
        </div>

        {/* Success banner */}
        {successMsg && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
            {successMsg} Redirecting to sign in…
          </div>
        )}

        {/* API-level error banner */}
        {apiError && !fieldErrors.email && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {apiError}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit} noValidate>

          {/* First Name (prenom) + Last Name (nom) — side by side */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="font-nunito text-xs font-black uppercase tracking-wider text-tealed/60 ml-2">
                First Name
              </label>
              <div className="relative">
                <Input
                  type="text"
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleChange}
                  placeholder="First name"
                  error={Boolean(fieldErrors.prenom)}
                  disabled={loading}
                  className="pl-12"
                />
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-tealed/40 pointer-events-none" />
              </div>
              {fieldErrors.prenom && (
                <p className="text-xs font-medium text-red-500 ml-1">{fieldErrors.prenom}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="font-nunito text-xs font-black uppercase tracking-wider text-tealed/60 ml-2">
                Last Name
              </label>
              <div className="relative">
                <Input
                  type="text"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  placeholder="Last name"
                  error={Boolean(fieldErrors.nom)}
                  disabled={loading}
                  className="pl-12"
                />
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-tealed/40 pointer-events-none" />
              </div>
              {fieldErrors.nom && (
                <p className="text-xs font-medium text-red-500 ml-1">{fieldErrors.nom}</p>
              )}
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="font-nunito text-xs font-black uppercase tracking-wider text-tealed/60 ml-2">
              Email Address
            </label>
            <div className="relative">
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="hello@example.com"
                error={Boolean(fieldErrors.email)}
                disabled={loading}
                className="pl-12"
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-tealed/40 pointer-events-none" />
            </div>
            {fieldErrors.email && (
              <p className="text-xs font-medium text-red-500 ml-1">{fieldErrors.email}</p>
            )}
          </div>

          {/* Phone + Nationality — side by side */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="font-nunito text-xs font-black uppercase tracking-wider text-tealed/60 ml-2">
                Phone Number
              </label>
              <div className="relative">
                <Input
                  type="tel"
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleChange}
                  placeholder="+216 00 000 000"
                  error={Boolean(fieldErrors.telephone)}
                  disabled={loading}
                  className="pl-12"
                />
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-tealed/40 pointer-events-none" />
              </div>
              {fieldErrors.telephone && (
                <p className="text-xs font-medium text-red-500 ml-1">{fieldErrors.telephone}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="font-nunito text-xs font-black uppercase tracking-wider text-tealed/60 ml-2">
                Nationality
              </label>
              <div className="relative">
                <Input
                  type="text"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleChange}
                  placeholder="e.g. Tunisian"
                  error={Boolean(fieldErrors.nationality)}
                  disabled={loading}
                  className="pl-12"
                />
                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-tealed/40 pointer-events-none" />
              </div>
              {fieldErrors.nationality && (
                <p className="text-xs font-medium text-red-500 ml-1">{fieldErrors.nationality}</p>
              )}
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="font-nunito text-xs font-black uppercase tracking-wider text-tealed/60 ml-2">
              Password
            </label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                error={Boolean(fieldErrors.password)}
                disabled={loading}
                className="pl-12 pr-12"
              />
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-tealed/40 pointer-events-none" />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-tealed"
                tabIndex={-1}
              >
                {showPassword
                  ? <EyeOffIcon className="h-5 w-5" />
                  : <EyeIcon    className="h-5 w-5" />
                }
              </button>
            </div>
            {fieldErrors.password && (
              <p className="text-xs font-medium text-red-500 ml-1">{fieldErrors.password}</p>
            )}
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={loading}
            className="group h-[60px] w-full rounded-2xl bg-tealed px-6 text-white shadow-xl transition-all hover:bg-tealed/90 hover:shadow-tealed/20 border-none disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="mx-auto h-5 w-5 animate-spin" />
            ) : (
              <>
                <span className="font-nunito flex-1 text-center text-lg font-black uppercase tracking-widest">
                  Start Learning Now
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-secondary-coral">
                  <ArrowRight className="h-6 w-6 text-white" />
                </div>
              </>
            )}
          </Button>
        </form>

      </div>
    </div>
  );
};

export default SignUpPage;