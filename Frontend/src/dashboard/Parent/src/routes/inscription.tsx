import { useState } from "react";
import { Link } from "react-router-dom";
import { SiteLayout, PageHero, Section } from "../components/qabas/SiteLayout";
import { Card, QButton, Badge } from "../components/qabas/ui";
import { children, programs } from "../lib/qabas-mock";
import { Check, ArrowRight, ArrowLeft, BookOpen, ClipboardList } from "lucide-react";

const steps = ["Child", "Program", "Confirmation"] as const;

export function Inscription() {
  const [step, setStep] = useState(0);
  const [child, setChild] = useState<string | null>(null);
  const [program, setProgram] = useState<string | null>(null);

  return (
    <SiteLayout>
      <div
        style={{
          backgroundColor: "#CFE7E8",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
      
        <div className="flex flex-col items-center justify-center text-center w-full gap-4">

          {/* Spark lines + Title */}
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute top-[-7px] left-[-18px] pointer-events-none">
              <span className="absolute left-[0px]  top-[10px] h-[12px] w-[2.5px] rotate-[-70deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[5px]  top-[3px]  h-[12px] w-[2.5px] rotate-[-40deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[12px] top-[0px]  h-[12px] w-[2.5px] rotate-[5deg]   rounded-full bg-[#EFC358]" />
            </div>
            <h1
              style={{
                fontFamily: "Nunito",
                fontWeight: 900,
                fontSize: "64px",
                lineHeight: "100%",
                letterSpacing: "0%",
                textAlign: "center",
                color: "#0B3C49",
                margin: 0,
                marginTop: 3,
              }}
            >
              Enrollment
            </h1>
          </div>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "Nunito",
              fontWeight: 800,
              fontSize: "28px",
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              color: "#0B3C49",
              marginTop: "8px",
              marginBottom: "0px",
            }}
          >
            Register your child in just 3 simple steps
          </p>

          {/* Button */}
          <div className="flex flex-wrap gap-6 mt-6 justify-center items-center">
            <Link
              to="/dashboard/parent/inscription"
              className="flex items-center gap-2 no-underline hover:opacity-90 transition-opacity"
              style={{
                fontFamily: "Nunito",
                fontWeight: 700,
                fontSize: "19px",
                lineHeight: "120%",
                color: "#ffffff",
                backgroundColor: "#EFC358",
                borderRadius: "9999px",
                padding: "16px 40px",
                textDecoration: "none",
              }}
            >
              <ClipboardList className="w-5 h-5 text-white shrink-0" />
              Start Enrollment
            </Link>
          </div>
        </div>
      </div>

      <Section>
        {/* Steps */}
        <div className="flex items-center justify-center gap-3 mb-10 flex-wrap">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-extrabold text-sm ${
                step >= i ? "bg-primary text-white" : "bg-mint text-primary-dark"
              }`}>
                <span className={`w-6 h-6 rounded-full grid place-items-center text-xs ${step > i ? "bg-white text-primary" : "bg-white/20"}`}>
                  {step > i ? <Check className="w-3 h-3" /> : i + 1}
                </span>
                {s}
              </div>
              {i < steps.length - 1 && <div className={`w-8 h-0.5 ${step > i ? "bg-primary" : "bg-mint"}`} />}
            </div>
          ))}
        </div>

        {step === 0 && (
          <div>
            <h2 className="text-xl font-extrabold text-primary-dark mb-5 text-center">Which child would you like to enroll?</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {children.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setChild(c.id)}
                  className={`text-left rounded-3xl p-5 border-2 transition-all ${
                    child === c.id ? "border-primary bg-mint/40 qabas-shadow" : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-14 h-14 rounded-2xl ${c.color} grid place-items-center text-xl font-extrabold text-primary-dark`}>{c.avatar}</div>
                    <div>
                      <h3 className="font-extrabold text-primary-dark">{c.name}</h3>
                      <p className="text-xs text-muted-foreground">{c.age} years old</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-xl font-extrabold text-primary-dark mb-5 text-center">Choose a program</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {programs.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setProgram(p.id)}
                  className={`text-left rounded-3xl overflow-hidden border-2 transition-all ${
                    program === p.id ? "border-primary qabas-shadow-lg" : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <div className={`${p.color} aspect-[4/3] grid place-items-center text-primary-dark`}>
                    <BookOpen className="w-12 h-12" />
                  </div>
                  <div className="p-5">
                    <Badge tone="beige">{p.age}</Badge>
                    <h3 className="font-extrabold text-lg text-primary-dark mt-2">{p.name}</h3>
                    <p className="text-xs text-muted-foreground">{p.duration} • {p.teacher}</p>
                    <div className="flex items-baseline gap-1 mt-3">
                      <span className="text-3xl font-extrabold text-primary">{p.price}€</span>
                      <span className="text-xs text-muted-foreground">/month</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <Card className="max-w-2xl mx-auto text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-mint grid place-items-center mx-auto">
              <Check className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-extrabold text-primary-dark">Confirm Enrollment</h2>
            <div className="bg-mint/40 rounded-2xl p-5 text-left space-y-2">
              <div className="flex justify-between"><span className="font-bold">Child</span><span>{children.find(c => c.id === child)?.name || "—"}</span></div>
              <div className="flex justify-between"><span className="font-bold">Program</span><span>{programs.find(p => p.id === program)?.name || "—"}</span></div>
              <div className="flex justify-between"><span className="font-bold">Instructor</span><span>{programs.find(p => p.id === program)?.teacher || "—"}</span></div>
              <div className="flex justify-between text-lg pt-2 border-t border-border">
                <span className="font-extrabold">Total</span>
                <span className="font-extrabold text-primary">{programs.find(p => p.id === program)?.price || 0}€/month</span>
              </div>
            </div>
            <QButton variant="primary" size="lg" className="w-full">
              Enroll My Child <ArrowRight className="w-4 h-4" />
            </QButton>
          </Card>
        )}

        <div className="flex justify-between mt-10 max-w-2xl mx-auto">
          <QButton variant="ghost" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
            <ArrowLeft className="w-4 h-4" /> Previous
          </QButton>
          {step < 2 && (
            <QButton
              variant="primary"
              disabled={(step === 0 && !child) || (step === 1 && !program)}
              onClick={() => setStep((s) => s + 1)}
            >
              Next <ArrowRight className="w-4 h-4" />
            </QButton>
          )}
        </div>
      </Section>
    </SiteLayout>
  );
}