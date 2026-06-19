import { useState } from "react";
import { SiteLayout, PageHero, Section, SectionHeader } from "../components/qabas/SiteLayout";
import { Card, QButton } from "../components/qabas/ui";
import { testimonials } from "../lib/qabas-mock";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

export function Temoignages() {
  const [i, setI] = useState(0);
  const [rating, setRating] = useState(5);
  const t = testimonials[i];

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Testimonials"
        title="Loved by Kids, Trusted by Parents"
        subtitle="Read our community's reviews or share your own experience."
      />
      <Section>
        <Card className="bg-beige !border-0 !p-10 relative overflow-hidden mb-12">
          <Quote className="absolute -top-6 -right-6 w-40 h-40 text-coral/15" />
          <div className="flex flex-col md:flex-row items-center gap-8 relative">
            <div className="w-28 h-28 rounded-full bg-white grid place-items-center text-4xl font-extrabold text-primary-dark shrink-0">
              {t.name[0]}
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex justify-center md:justify-start gap-1 mb-3">
                {[...Array(t.rating)].map((_, k) => <Star key={k} className="w-5 h-5 fill-coral text-coral" />)}
              </div>
              <p className="text-xl md:text-2xl font-bold text-primary-dark italic leading-snug">"{t.text}"</p>
              <p className="mt-4 font-extrabold text-primary-dark">{t.name} <span className="text-sm font-semibold text-foreground/60">({t.country})</span></p>
            </div>
            <div className="flex md:flex-col gap-2">
              <button onClick={() => setI((i - 1 + testimonials.length) % testimonials.length)} className="w-10 h-10 grid place-items-center rounded-full bg-white hover:bg-primary hover:text-white"><ChevronLeft className="w-4 h-4" /></button>
              <button onClick={() => setI((i + 1) % testimonials.length)} className="w-10 h-10 grid place-items-center rounded-full bg-white hover:bg-primary hover:text-white"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
        </Card>

        <SectionHeader eyebrow="Your opinion matters" title="Leave a Testimonial" />
        <Card className="max-w-2xl">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-extrabold mb-2">Your rating</label>
              <div className="flex gap-1">
                {[1,2,3,4,5].map((n) => (
                  <button key={n} onClick={() => setRating(n)}>
                    <Star className={`w-7 h-7 ${n <= rating ? "fill-coral text-coral" : "text-muted-foreground/30"}`} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-extrabold mb-2">Your comment</label>
              <textarea rows={4} placeholder="Share your experience..." className="w-full px-4 py-3 rounded-2xl bg-mint/40 border border-border focus:outline-none focus:ring-2 focus:ring-primary text-sm font-semibold" />
            </div>
            <QButton variant="primary" size="lg">Publish my testimonial</QButton>
          </div>
        </Card>
      </Section>
    </SiteLayout>
  );
}
