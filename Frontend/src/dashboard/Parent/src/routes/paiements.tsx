import { SiteLayout, PageHero, Section, SectionHeader } from "../components/qabas/SiteLayout";
import { Card, QButton, Badge } from "../components/qabas/ui";
import { payments } from "../lib/qabas-mock";
import { Download, ShieldCheck, CreditCard, Calendar, Play } from "lucide-react";

export function Paiements() {
  return (
    <SiteLayout>
      <PageHero
        title={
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
              Payments
            </h1>
          </div>
        }
        subtitle={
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
            Manage your payments with ease
          </p>
        }
      >
        <div className="flex flex-col items-center justify-center text-center w-full gap-4">

          {/* Description */}
          <p
            style={{
              fontFamily: "Nunito",
              fontWeight: 600,
              fontSize: "18px",
              lineHeight: "150%",
              textAlign: "center",
              color: "#58737B",
              maxWidth: "560px",
              marginTop: "4px",
              marginBottom: "0px",
            }}
    >
      Manage payments, download your invoices and stay up to date.
    </p>

    {/* Buttons */}
    <div className="flex flex-wrap gap-6 mt-6 justify-center items-center">

      {/* Pay now — golden pill */}
      <button
        className="!rounded-full !px-10 !py-4 !bg-[#EFC358] !border-0 !shadow-none hover:!bg-[#e0b040] flex items-center gap-2 cursor-pointer"
        style={{
          fontFamily: "Nunito",
          fontWeight: 900,
          fontSize: "19px",
          lineHeight: "120%",
          letterSpacing: "0%",
          color: "#ffffff",
        }}
      >
        <ShieldCheck className="w-5 h-5 text-white shrink-0" />
        Proceed to Payment
      </button>

      {/* Download invoices — white circle + label */}
      <button
        className="flex items-center gap-3 bg-transparent border-0 cursor-pointer"
        onClick={() => {}}
      >
        <div className="w-14 h-14 rounded-full bg-white shadow-md grid place-items-center shrink-0">
          <Download className="w-5 h-5 text-[#0B3C49]" />
        </div>
        <span
          style={{
            fontFamily: "Nunito",
            fontWeight: 900,
            fontSize: "19px",
            lineHeight: "120%",
            letterSpacing: "0%",
            color: "#10878B",
          }}
        >
          Download Invoices
        </span>
      </button>

    </div>
  </div>
</PageHero>
      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Cart summary */}
          <div className="lg:col-span-2 grid gap-4">
            <SectionHeader eyebrow="Cart" title="Summary" />
            <Card>
              <div className="divide-y divide-border">
                {[
                  { prog: "Rowad Qabas", child: "Lina", price: 29 },
                  { prog: "Bareem Qabas", child: "Adam", price: 19 },
                ].map((it, i) => (
                  <div key={i} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                    <div className="w-12 h-12 rounded-2xl bg-mint grid place-items-center text-primary-dark"><CreditCard className="w-5 h-5" /></div>
                    <div className="flex-1">
                      <h4 className="font-extrabold text-primary-dark">{it.prog}</h4>
                      <p className="text-xs text-muted-foreground">For {it.child}</p>
                    </div>
                    <span className="font-extrabold text-primary">{it.price}€</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-5 border-t border-border flex items-center justify-between">
                <span className="font-extrabold text-lg">Total</span>
                <span className="font-extrabold text-2xl text-primary">48€</span>
              </div>
            </Card>

            <SectionHeader eyebrow="History" title="Your Payments" />
            <Card className="!p-0 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-mint/50 text-primary-dark">
                  <tr>
                    <th className="text-left p-4 font-extrabold text-xs uppercase tracking-wider">Date</th>
                    <th className="text-left p-4 font-extrabold text-xs uppercase tracking-wider">Details</th>
                    <th className="text-left p-4 font-extrabold text-xs uppercase tracking-wider">Amount</th>
                    <th className="text-left p-4 font-extrabold text-xs uppercase tracking-wider">Status</th>
                    <th className="p-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {payments.map((p) => (
                    <tr key={p.id}>
                      <td className="p-4 font-semibold">{p.date}</td>
                      <td className="p-4">{p.program}</td>
                      <td className="p-4 font-extrabold">{p.amount}€</td>
                      <td className="p-4">
                        <Badge tone={p.status === "Payé" ? "success" : "beige"}>{p.status}</Badge>
                      </td>
                      <td className="p-4 text-right">
                        <button className="inline-flex items-center gap-1 text-primary font-bold text-xs hover:underline">
                          <Download className="w-3 h-3" /> Invoice
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>

          {/* Checkout */}
          <aside className="space-y-4">
            <Card className="bg-primary text-white !border-0">
              <ShieldCheck className="w-8 h-8 mb-3" />
              <h3 className="font-extrabold text-xl mb-1">Secure Payment</h3>
              <p className="text-sm text-white/80 mb-5">Your data is encrypted and protected.</p>
              <div className="space-y-3 text-sm mb-5">
                <div className="flex justify-between"><span className="text-white/70">Subtotal</span><span className="font-bold">48€</span></div>
                <div className="flex justify-between"><span className="text-white/70">Discount</span><span className="font-bold">−0€</span></div>
                <div className="flex justify-between pt-3 border-t border-white/20"><span>Total</span><span className="font-extrabold text-lg">48€</span></div>
              </div>
              <QButton variant="coral" size="lg" className="w-full !bg-white !text-primary-dark hover:!bg-beige">
                <ShieldCheck className="w-4 h-4" /> Proceed to Payment
              </QButton>
            </Card>
            <Card className="bg-beige !border-0">
              <Calendar className="w-6 h-6 text-primary-dark mb-2" />
              <h4 className="font-extrabold text-primary-dark">Next Payment</h4>
              <p className="text-sm text-foreground/70 mt-1">November 15, 2025 · 29€</p>
            </Card>
          </aside>
        </div>
      </Section>
    </SiteLayout>
  );
}
