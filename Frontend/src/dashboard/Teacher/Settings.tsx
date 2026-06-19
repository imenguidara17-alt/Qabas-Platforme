"use client";

import { useState } from "react";
import { User, Bell, Lock, Globe, Moon, Sun } from "lucide-react";

const tabs = [
  { id: "profile",       label: "Profile",        icon: User },
  { id: "notifications", label: "Notifications",  icon: Bell },
  { id: "security",      label: "Security",       icon: Lock },
  { id: "preferences",   label: "Preferences",    icon: Globe },
];

export const TeacherSettings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [sessionReminder, setSessionReminder] = useState(true);

  return (
    <div className="font-['Nunito'] space-y-6 max-w-4xl">
      <div>
        <h2 className="text-[17px] font-black text-[#065567]">Settings</h2>
        <p className="text-sm font-semibold text-[#4A7D88]">Manage your account preferences</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar tabs */}
        <div className="w-48 shrink-0 space-y-1">
          {tabs.map(t => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-bold transition-colors text-left ${
                  active ? "bg-[#E6F2F4] text-[#10878B]" : "text-[#4A7D88] hover:bg-slate-50"
                }`}
              >
                <Icon size={15} strokeWidth={2.5} />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Content panel */}
        <div className="flex-1 bg-white rounded-[24px] border border-slate-100 shadow-[0_8px_24px_rgba(6,85,103,0.03)] p-7 space-y-6">

          {activeTab === "profile" && (
            <>
              <h3 className="text-[15px] font-black text-[#065567] border-b border-slate-100 pb-4">Profile Information</h3>
              <div className="flex items-center gap-5">
                <div className="h-16 w-16 rounded-full bg-[#CFE7E8] flex items-center justify-center text-[#065567] font-black text-xl shrink-0">T</div>
                <button className="px-4 py-2 rounded-full border border-[#10878B] text-[#10878B] text-[12px] font-black hover:bg-[#E6F2F4] transition-colors">
                  Change Photo
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "First Name", placeholder: "Prenom" },
                  { label: "Last Name",  placeholder: "Nom" },
                  { label: "Email",      placeholder: "teacher@qabas.com" },
                  { label: "Phone",      placeholder: "+216 XX XXX XXX" },
                ].map(f => (
                  <div key={f.label} className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-black text-[#065567]">{f.label}</label>
                    <input
                      placeholder={f.placeholder}
                      className="h-11 bg-[#F8FAFC] rounded-[12px] px-4 text-[13px] font-semibold text-[#065567] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#10878B]/20 border border-slate-100"
                    />
                  </div>
                ))}
              </div>
              <button className="px-6 py-2.5 rounded-full bg-[#10878B] hover:bg-[#0c6b6e] text-white text-[13px] font-black transition-colors">
                Save Changes
              </button>
            </>
          )}

          {activeTab === "notifications" && (
            <>
              <h3 className="text-[15px] font-black text-[#065567] border-b border-slate-100 pb-4">Notification Preferences</h3>
              <div className="space-y-4">
                {[
                  { label: "Email Notifications",  sub: "Receive updates via email",              val: emailNotif,      set: setEmailNotif },
                  { label: "Push Notifications",   sub: "Browser push notifications",             val: pushNotif,       set: setPushNotif },
                  { label: "Session Reminders",    sub: "Get reminded 15 min before each session",val: sessionReminder, set: setSessionReminder },
                ].map(n => (
                  <div key={n.label} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                    <div>
                      <p className="text-[13px] font-black text-[#065567]">{n.label}</p>
                      <p className="text-[11px] font-semibold text-slate-400">{n.sub}</p>
                    </div>
                    <button
                      onClick={() => n.set(!n.val)}
                      className={`w-11 h-6 rounded-full transition-colors relative ${n.val ? "bg-[#10878B]" : "bg-slate-200"}`}
                    >
                      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${n.val ? "left-5" : "left-0.5"}`} />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === "security" && (
            <>
              <h3 className="text-[15px] font-black text-[#065567] border-b border-slate-100 pb-4">Security</h3>
              <div className="space-y-4">
                {[
                  { label: "Current Password",  placeholder: "••••••••", type: "password" },
                  { label: "New Password",       placeholder: "••••••••", type: "password" },
                  { label: "Confirm Password",   placeholder: "••••••••", type: "password" },
                ].map(f => (
                  <div key={f.label} className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-black text-[#065567]">{f.label}</label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      className="h-11 bg-[#F8FAFC] rounded-[12px] px-4 text-[13px] font-semibold text-[#065567] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#10878B]/20 border border-slate-100"
                    />
                  </div>
                ))}
              </div>
              <button className="px-6 py-2.5 rounded-full bg-[#10878B] hover:bg-[#0c6b6e] text-white text-[13px] font-black transition-colors mt-2">
                Update Password
              </button>
            </>
          )}

          {activeTab === "preferences" && (
            <>
              <h3 className="text-[15px] font-black text-[#065567] border-b border-slate-100 pb-4">Preferences</h3>
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-black text-[#065567]">Theme</p>
                    <p className="text-[11px] font-semibold text-slate-400">Switch between light and dark mode</p>
                  </div>
                  <button
                    onClick={() => setDarkMode(d => !d)}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#F8FAFC] border border-slate-200 text-[12px] font-black text-[#065567] hover:bg-slate-100 transition-colors"
                  >
                    {darkMode ? <Moon size={14} /> : <Sun size={14} />}
                    {darkMode ? "Dark" : "Light"}
                  </button>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-black text-[#065567]">Language</label>
                  <select className="h-11 bg-[#F8FAFC] rounded-[12px] px-4 text-[13px] font-semibold text-[#065567] outline-none focus:ring-2 focus:ring-[#10878B]/20 border border-slate-100">
                    <option>English</option>
                    <option>Arabic (عربي)</option>
                    <option>French (Français)</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-black text-[#065567]">Timezone</label>
                  <select className="h-11 bg-[#F8FAFC] rounded-[12px] px-4 text-[13px] font-semibold text-[#065567] outline-none focus:ring-2 focus:ring-[#10878B]/20 border border-slate-100">
                    <option>UTC+1 (Tunis)</option>
                    <option>UTC+2 (Cairo)</option>
                    <option>UTC+3 (Riyadh)</option>
                    <option>UTC+0 (London)</option>
                  </select>
                </div>
              </div>
              <button className="px-6 py-2.5 rounded-full bg-[#10878B] hover:bg-[#0c6b6e] text-white text-[13px] font-black transition-colors mt-2">
                Save Preferences
              </button>
            </>
          )}

        </div>
      </div>
    </div>
  );
};
