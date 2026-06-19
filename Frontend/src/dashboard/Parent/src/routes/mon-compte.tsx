import { SiteLayout, PageHero, Section } from "../components/qabas/SiteLayout";
import { Card, QButton } from "../components/qabas/ui";
import { LogOut, Bell, Lock, User } from "lucide-react";

export function MonCompte() {
  return (
    <SiteLayout>
      <PageHero
        title={
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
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
                My Account
              </h1>
            </div>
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
            Your personal preferences
          </p>
        }
      >
        <p
          style={{
            fontFamily: "Nunito",
            fontWeight: 700,
            fontSize: "16px",
            lineHeight: "150%",
            textAlign: "center",
            color: "#0B3C49",
            opacity: 0.7,
            marginTop: "4px",
            maxWidth: "480px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Update your information and customize your Qabas experience.
        </p>
      </PageHero>

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          <aside className="space-y-1">
            {[
              { icon: User, label: "Personal Information" },
              { icon: Lock, label: "Password" },
              { icon: Bell, label: "Notification Preferences" },
            ].map((s, i) => (
              <button
                key={i}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-extrabold text-sm ${
                  i === 0
                    ? "bg-primary text-white"
                    : "hover:bg-mint text-primary-dark"
                }`}
              >
                <s.icon className="w-4 h-4" /> {s.label}
              </button>
            ))}
          </aside>

          <div className="lg:col-span-2 space-y-6">
            <Card>
              <h3 className="font-extrabold text-lg text-primary-dark mb-5">
                Personal Information
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="First Name" defaultValue="Sarah" />
                <Field label="Last Name" defaultValue="M." />
                <Field label="Email" defaultValue="sarah@example.com" type="email" />
                <Field label="Phone" defaultValue="+216 22 567 789" />
                <Field label="City" defaultValue="Tunis" />
                <Field label="Country" defaultValue="Tunisia" />
              </div>
              <div className="mt-5 flex gap-3">
                <QButton variant="primary">Save</QButton>
                <QButton variant="secondary">Cancel</QButton>
              </div>
            </Card>

            <Card>
              <h3 className="font-extrabold text-lg text-primary-dark mb-5">
                Notification Preferences
              </h3>
              <div className="space-y-3">
                {[
                  "Email — Upcoming Sessions",
                  "Email — Messages from Instructors",
                  "Push — Payment Reminders",
                  "Weekly Newsletter",
                ].map((l) => (
                  <label
                    key={l}
                    className="flex items-center justify-between p-3 rounded-2xl bg-mint/40 cursor-pointer"
                  >
                    <span className="text-sm font-bold">{l}</span>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-5 h-5 accent-[color:var(--primary)]"
                    />
                  </label>
                ))}
              </div>
            </Card>

            <Card className="!bg-rose-50 !border-rose-200">
              <h3 className="font-extrabold text-rose-700 mb-2">
                Danger Zone
              </h3>
              <p className="text-sm text-rose-600/80 mb-4">
                Sign out of your Qabas account.
              </p>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-600 text-white font-extrabold text-sm hover:bg-rose-700">
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </Card>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}

function Field({
  label,
  defaultValue,
  type = "text",
}: {
  label: string;
  defaultValue?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-extrabold uppercase tracking-wider text-foreground/60 mb-1.5">
        {label}
      </label>
      <input
        type={type}
        defaultValue={defaultValue}
        className="w-full px-4 py-2.5 rounded-2xl bg-mint/40 border border-border focus:outline-none focus:ring-2 focus:ring-primary text-sm font-semibold"
      />
    </div>
  );
}