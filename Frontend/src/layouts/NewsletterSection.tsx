import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { cn } from "../lib/utils";

const newsletterContent = {
  title: "Join Our Newsletter For Weekly \n sparks of wisdom",
  description:
    "Get parenting tips, free ressources, and early acess to new lessons delivered to your inbox",
  emailPlaceholder: "Your email adress",
  cta: "Subscribe",
};

export const NewsletterSection = (): JSX.Element => {
  const [email, setEmail]       = useState("");
  const [error, setError]       = useState(false);
  const [status, setStatus]     = useState<"idle" | "loading" | "success">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      setError(true);
      setTimeout(() => setError(false), 500);
      return;
    }

    setStatus("loading");

    // Simulate async send
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1200);
  };

  const handleReset = () => setStatus("idle");

  return (
    <section className="w-full px-[38px] py-12 sm:py-16">
      <div className="max-w-[1440px] mx-auto">
        <Card className="w-full overflow-hidden rounded-[48px] border-0 bg-[#F7E1AD] shadow-none">
          <CardContent className="p-0 relative min-h-[500px] flex items-center justify-center">

            {/* Decorative motifs */}
            <img className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-auto opacity-70" alt="" src="/images/Motif-Orange-Gauche.svg" />
            <img className="pointer-events-none absolute top-0 right-0 h-[300px] w-auto opacity-70" alt="" src="/images/Motif-Orange-Droite.svg" />

            {/* Central content */}
            <div className="relative z-10 px-6 py-20 flex flex-col items-center text-center max-w-4xl w-full">

              <header className="relative z-10 mx-auto flex w-full flex-col items-center">
                <h2 className="whitespace-pre-line font-heading-heading-1 text-[length:var(--heading-heading-1-font-size)] font-[number:var(--heading-heading-1-font-weight)] leading-[1.2] tracking-[var(--heading-heading-1-letter-spacing)] text-[#065567]">
                  {newsletterContent.title}
                </h2>
                <p className="mt-8 max-w-[631px] font-heading-heading-4 text-[length:var(--heading-heading-4-font-size)] font-[number:var(--heading-heading-4-font-weight)] leading-relaxed text-[#065567]/70">
                  {newsletterContent.description}
                </p>
              </header>

              {/* Form / Success toggle */}
              <div className="relative z-10 mt-12 w-full max-w-[622px]">
                <AnimatePresence mode="wait">

                  {/* ── Success state ── */}
                  {status === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.85, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.85, y: -10 }}
                      transition={{ type: "spring", stiffness: 220, damping: 22 }}
                      className="flex flex-col items-center gap-4 rounded-[32px] bg-white/60 px-8 py-8 backdrop-blur-sm"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
                        className="flex h-16 w-16 items-center justify-center rounded-full bg-[#065567] shadow-[0_8px_24px_rgba(6,85,103,0.25)]"
                      >
                        <CheckCircle2 className="h-8 w-8 text-white" strokeWidth={2} />
                      </motion.div>
                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-xl font-black text-[#065567] [font-family:'Nunito',Helvetica]"
                      >
                        You're in! 🎉
                      </motion.p>
                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-sm font-semibold text-[#065567]/70 [font-family:'Nunito',Helvetica]"
                      >
                        Thank you for subscribing. Check your inbox for a welcome email.
                      </motion.p>
                      <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.55 }}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={handleReset}
                        className="mt-1 rounded-full border-2 border-[#065567]/30 px-6 py-2 text-sm font-bold text-[#065567]/70 hover:border-[#065567] hover:text-[#065567] transition-colors [font-family:'Nunito',Helvetica]"
                      >
                        Subscribe another email
                      </motion.button>
                    </motion.div>
                  ) : (

                  /* ── Form state ── */
                    <motion.form
                      key="form"
                      onSubmit={handleSubscribe}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="flex w-full flex-col items-center gap-3 sm:flex-row sm:items-stretch sm:justify-center"
                    >
                      <label className="sr-only" htmlFor="newsletter-email">
                        {newsletterContent.emailPlaceholder}
                      </label>

                      <Input
                        id="newsletter-email"
                        type="email"
                        placeholder={newsletterContent.emailPlaceholder}
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); if (error) setError(false); }}
                        error={error}
                        disabled={status === "loading"}
                        className={cn(
                          "h-16 w-full sm:w-[442px] rounded-full px-8 bg-[#f9e7bc] border-[#4a6e7533] text-[#065567] placeholder:text-[#065567]/40",
                          "focus:bg-[#f9e7bc] disabled:opacity-60"
                        )}
                      />

                      <motion.div
                        whileHover={status !== "loading" ? { scale: 1.04 } : {}}
                        whileTap={status !== "loading" ? { scale: 0.96 } : {}}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      >
                        <Button
                          type="submit"
                          disabled={status === "loading"}
                          className="h-16 w-full sm:w-auto rounded-full bg-[#065567] px-10 font-heading-heading-4 text-[19px] font-black text-white hover:bg-[#065567]/90 shadow-md disabled:opacity-80 flex items-center gap-2"
                        >
                          {status === "loading" ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                                className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white"
                              />
                              Sending…
                            </>
                          ) : (
                            <>
                              {newsletterContent.cta}
                              <Send className="h-5 w-5" strokeWidth={2} />
                            </>
                          )}
                        </Button>
                      </motion.div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
