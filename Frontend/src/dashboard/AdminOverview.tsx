import { useAuth } from "../context/AuthContext";

export const AdminOverview = (): JSX.Element => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-teal-800 font-semibold">Admin Dashboard</p>
              <h1 className="mt-3 text-4xl font-extrabold text-slate-900">Overview</h1>
              <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600">
                Welcome back{user ? `, ${user.name}` : ""}. This is the admin overview where you can manage users, payments, reports, and platform settings.
              </p>
            </div>
            <div className="inline-flex items-center gap-3 rounded-full bg-teal-50 px-5 py-3 text-sm font-semibold text-teal-900 shadow-sm">
              <span>Admin</span>
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-teal-700" />
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Users", value: "48 720" },
            { label: "Live Sessions", value: "14" },
            { label: "Orders", value: "1 284" },
            { label: "Revenue", value: "$31 540" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-3xl bg-white p-6 shadow-sm border border-slate-200">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">{stat.label}</p>
              <p className="mt-3 text-3xl font-extrabold text-slate-900">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
