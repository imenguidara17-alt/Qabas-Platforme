import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Star, Check, Phone, Mail, MapPin } from "lucide-react";
import { SiteLayout, Section } from "../components/qabas/SiteLayout";

export const Route = createFileRoute("/add-testimonial")({
  component: AddTestimonialPage,
});

function AddTestimonialPage() {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [success, setSuccess] = useState(false);

  const publish = () => {
    const newErrors: Record<string, boolean> = {};
    if (!name) newErrors.name = true;
    if (!country) newErrors.country = true;
    if (!comment) newErrors.comment = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newTestimonial = { name, country, text: comment, rating };
    const existing = JSON.parse(
      localStorage.getItem("qabas-testimonials") || "[]"
    );
    existing.push(newTestimonial);
    localStorage.setItem("qabas-testimonials", JSON.stringify(existing));

    setSuccess(true);
    setTimeout(() => {
      window.location.href = "/testimonials";
    }, 2000);
  };

  const inputClass = (field: string) =>
    [
      "w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-all",
      "bg-white focus:ring-2 focus:ring-teal-600/20",
      errors[field]
        ? "border-red-400 focus:border-red-400"
        : "border-gray-200 focus:border-teal-600",
    ].join(" ");

  return (
    <SiteLayout>
      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="flex rounded-2xl overflow-hidden border border-gray-100 shadow-sm min-h-[520px]">

            {/* ── Sidebar ── */}
            <div className="w-72 flex-shrink-0 bg-[#10878B] text-white p-8 flex flex-col gap-6">
              <div>
                <h2 className="text-2xl font-bold leading-snug">
                  Laisser un témoignage
                </h2>
                <p className="text-md text-[#EFC358] mb-3 capitalize font-bold ">
  votre avis compte
</p>
              </div>

              <p className="text-sm text-[#FFFFFF] leading-relaxed">
                Partagez votre expérience avec nous. Votre retour nous aide
                à améliorer nos services.
              </p>

              {/* Contact info */}
              <div className="mt-auto flex flex-col gap-3">
                {[
                  { Icon: Phone, text: "+216 22 567 789" },
                  { Icon: Mail, text: "qabascontact@gmail.com" },
                  { Icon: MapPin, text: "Tunis, dehfcbh" },
                ].map(({ Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 text-sm text-white/85">
                    <Icon className="w-4 h-4 text-white/50 flex-shrink-0" />
                    {text}
                  </div>
                ))}
              </div>

              {/* Socials */}
              <div className="flex gap-2.5">
                {["facebook", "instagram", "linkedin"].map((s) => (
                  <button
                    key={s}
                    className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                    aria-label={s}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      {s === "facebook" && (
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      )}
                      {s === "instagram" && (
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.333 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.333-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.333-2.633 1.308-3.608C4.516 2.497 5.783 2.226 7.15 2.163 8.416 2.105 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                      )}
                      {s === "linkedin" && (
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                      )}
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            {/* ── Form ── */}
            <div className="flex-1 bg-white p-8 flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-4">
                
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  Votre note
                </label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      onMouseEnter={() => setHoverRating(n)}
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      <Star
  className={`w-7 h-7 transition ${
    n <= (hoverRating || rating)
      ? "fill-[#EFC358] text-[#EFC358]"
      : "text-gray-300"
  }`}
/>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1">
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  Your comment
                </label>
                <textarea
                  rows={10}
                  value={comment}
                  onChange={(e) => {
                    setComment(e.target.value);
                    setErrors((p) => ({ ...p, comment: false }));
                  }}
                  placeholder="Partagez votre expérience..."
className={`${inputClass("comment")} text-xs`}
                />
              </div>

              <div className="flex justify-end">
                <button
  onClick={publish}
  className="bg-[#10878B] hover:bg-[#0d6e72] active:scale-[0.98] text-[#FFFFFF] text-sm font-semibold px-7 py-3 rounded-full transition-all duration-200 shadow-sm"
>
  Share
</button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Success overlay ── */}
        {success && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 text-center shadow-xl w-80">
              <div className="w-16 h-16 rounded-full bg-teal-50 mx-auto flex items-center justify-center mb-4">
                <Check className="w-8 h-8 text-teal-700" />
              </div>
              <h3 className="font-bold text-xl mb-1">Publié !</h3>
              <p className="text-sm text-gray-500">
                Your testimonial has been successfully added.
              </p>
            </div>
          </div>
        )}
      </Section>
    </SiteLayout>
  );
}