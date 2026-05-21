
import { useState } from "react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { EyeIcon, EyeOffIcon, ArrowRight, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.js";
import authService from "../../services/authService";
export const SignInPage = (): JSX.Element => {
  const navigate  = useNavigate();
  const { login } = useAuth();

  // ─── Form state ────────────────────────────────────────────────────────────
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  // ─── UI state ──────────────────────────────────────────────────────────────
  const [loading, setLoading]     = useState(false);
  const [apiError, setApiError]   = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ email?: boolean; password?: boolean }>({});

  // ─── Helpers ───────────────────────────────────────────────────────────────
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear inline error as user types
    if (fieldErrors[name as keyof typeof fieldErrors]) {
      setFieldErrors((prev) => ({ ...prev, [name]: false }));
    }
    setApiError(null);
  };

  /**
   * Client-side validation before hitting the API.
   * Returns true when all fields are valid.
   */
  const validate = (): boolean => {
    const errors: typeof fieldErrors = {};
    if (!formData.email.trim())    errors.email    = true;
    if (!formData.password.trim()) errors.password = true;
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  /**
   * Navigate to the appropriate dashboard based on the user's role.
   * Roles from backend User model: "admin" | "teacher" | "parent" | "student"
   */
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
      // POST /api/auth/login → { token, user }
      const { token, user } = await authService.login({
        email:    formData.email,
        password: formData.password,
      });

      login(token, user);      // persist to AuthContext + localStorage
      redirectByRole(user.role);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Login failed. Please try again.";
      setApiError(message);

      // Highlight the relevant field based on backend message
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
    <div className="flex min-h-screen w-full bg-white font-body-body">

      {/* Left column — illustration */}
      <div className="relative hidden w-1/2 lg:block">
        <img
          src="/images/signin-illustration.png"
          alt="Kids Learning"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-tealed/10 mix-blend-multiply" />
      </div>

      {/* Right column — form */}
      <div className="flex w-full flex-col justify-center px-8 lg:w-1/2 lg:px-[100px]">

        {/* Header */}
        <div className="mb-10 text-left">
          <div className="relative mb-2 inline-block">
            <div className="absolute -left-5 top-0 flex h-5 w-6 pointer-events-none">
              <span className="absolute left-[0px] top-[8px] h-[10px] w-[2px] rotate-[-70deg] rounded-full bg-secondary-coral" />
              <span className="absolute left-[4px] top-[3px] h-[10px] w-[2px] rotate-[-40deg] rounded-full bg-secondary-coral" />
              <span className="absolute left-[10px] top-[0px] h-[10px] w-[2px] rotate-[5deg] rounded-full bg-secondary-coral" />
            </div>
            <h4 className="font-nunito text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] text-secondary-coral uppercase tracking-widest">
              Welcome Back
            </h4>
          </div>

          <h1 className="font-nunito text-tealed text-[length:var(--heading-heading-1-font-size)] font-[number:var(--heading-heading-1-font-weight)] leading-tight">
            Sign In to Your Account
          </h1>

          <p className="font-noto-arabic text-slategray mt-3 text-lg">
            Don't have an account?{" "}
            <Link to="/signup" className="font-bold text-secondary-coral hover:underline">
              Create one now
            </Link>
          </p>
        </div>

        {/* API-level error banner */}
        {apiError && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {apiError}
          </div>
        )}

        {/* Form */}
        <form className="space-y-6" onSubmit={handleSubmit} noValidate>

          {/* Email */}
          <div className="space-y-2">
            <label className="font-nunito text-sm font-black uppercase tracking-wider text-tealed/60">
              Email Address
            </label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              error={fieldErrors.email}
              disabled={loading}
              className="h-14 rounded-xl border-gray-100 bg-gray-50/50 px-6 focus:border-tealed focus:ring-tealed"
            />
            {fieldErrors.email && (
              <p className="text-xs font-medium text-red-500 ml-1">
                Please enter a valid email address.
              </p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="font-nunito text-sm font-black uppercase tracking-wider text-tealed/60">
                Password
              </label>
              <Link to="/forgot-password" className="text-sm font-bold text-tealed hover:text-secondary-coral">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                error={fieldErrors.password}
                disabled={loading}
                className="h-14 rounded-xl border-gray-100 bg-gray-50/50 px-6 focus:border-tealed focus:ring-tealed"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-4 top-4 text-gray-400 hover:text-tealed"
                tabIndex={-1}
              >
                {showPassword
                  ? <EyeOffIcon className="h-6 w-6" />
                  : <EyeIcon    className="h-6 w-6" />
                }
              </button>
            </div>
            {fieldErrors.password && (
              <p className="text-xs font-medium text-red-500 ml-1">
                Please enter your password.
              </p>
            )}
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={loading}
            className="group h-14 w-full rounded-2xl bg-tealed px-6 text-white shadow-lg transition-all hover:bg-tealed/90 hover:shadow-tealed/20 border-none disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="mx-auto h-5 w-5 animate-spin" />
            ) : (
              <>
                <span className="font-nunito flex-1 text-center text-lg font-extrabold uppercase tracking-widest">
                  Sign In
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-secondary-coral">
                  <ArrowRight className="h-5 w-5 text-white" />
                </div>
              </>
            )}
          </Button>
        </form>

        {/* Social login divider */}
        <div className="mt-8">
          <div className="relative mb-6 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-100" />
            </div>
            <span className="relative bg-white px-4 font-nunito text-xs font-bold uppercase tracking-widest text-gray-400">
              Or login with
            </span>
          </div>

          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              className="h-14 w-full rounded-xl border-gray-100 font-nunito font-bold text-tealed hover:bg-gray-50"
            >
              <img src="/google-icon.svg" className="mr-2 h-5 w-5" alt="Google" />
              Google
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-14 w-full rounded-xl border-gray-100 font-nunito font-bold text-tealed hover:bg-gray-50"
            >
              <img src="/apple-icon.svg" className="mr-2 h-5 w-5" alt="Apple" />
              Apple
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SignInPage;