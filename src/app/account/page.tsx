"use client";
import { useState, useCallback } from "react";
import Image from "next/image";
import { useAuth } from "@/lib/auth/AuthContext";
import { updateProfileApi } from "@/lib/api/auth";
import { SearchableSelect } from "@/components/ui/SearchableSelect";
import { COUNTRIES, getIsdCodeByCountry } from "@/lib/data/countries";
import { TECHNOLOGIES } from "@/lib/data/technologies";
import { Edit3, Save, X, Loader2, Calendar, Mail, Shield } from "lucide-react";
import toast from "react-hot-toast";
import type { User } from "@/lib/types/user";

const countryOpts = COUNTRIES.map((c) => ({ value: c.name, label: `${c.flag} ${c.name}` }));
const isdOpts = COUNTRIES.map((c) => ({ value: c.isdCode, label: `${c.flag} ${c.name} (${c.isdCode})` }));
const techOpts = TECHNOLOGIES.map((t) => ({ value: t.value, label: t.label }));

export default function AccountPage() {
  const { user, updateUserState } = useAuth();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: user?.name || "", mobile: user?.mobile || "", isd_code: user?.isd_code || "", technology: user?.technology || "", country: user?.country || "", city: user?.city || "" });

  const updateField = useCallback((field: string, value: string) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "country") { const isd = getIsdCodeByCountry(value); if (isd) next.isd_code = isd; }
      return next;
    });
  }, []);

  function startEdit() {
    setForm({ name: user?.name || "", mobile: user?.mobile || "", isd_code: user?.isd_code || "", technology: user?.technology || "", country: user?.country || "", city: user?.city || "" });
    setEditing(true);
  }

  async function handleSave() {
    setLoading(true);
    try {
      const res = await updateProfileApi(form);
      if (res.success && res.data) { updateUserState(res.data as User); toast.success("Profile updated!"); setEditing(false); }
      else { toast.error(res.message || "Update failed"); }
    } catch (err) { toast.error(err instanceof Error ? err.message : "Update failed"); }
    finally { setLoading(false); }
  }

  if (!user) return null;

  const initials = user.name ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "U";
  const joinDate = user.created_at ? new Date(user.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "";

  const inputCls = "w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-all";
  const readCls = "text-slate-900 text-sm font-medium";

  return (
    <div className="space-y-6">
      {/* Profile Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-start sm:items-center gap-5 flex-col sm:flex-row">
          {user.profile_picture ? (
            <Image src={user.profile_picture} alt={user.name} width={80} height={80} className="w-20 h-20 rounded-2xl object-cover border-2 border-sky-100" referrerPolicy="no-referrer" />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">{initials}</div>
          )}
          <div className="flex-1">
            <h2 className="text-xl font-bold text-slate-900">{user.name || "User"}</h2>
            <p className="text-slate-500 text-sm flex items-center gap-1.5 mt-1"><Mail size={14} />{user.email}</p>
            <div className="flex items-center gap-4 mt-2">
              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${user.login_type === "GOOGLE" ? "bg-blue-50 text-blue-700" : "bg-emerald-50 text-emerald-700"}`}>
                <Shield size={12} />{user.login_type === "GOOGLE" ? "Google Account" : "Email Account"}
              </span>
              {joinDate && <span className="text-slate-400 text-xs flex items-center gap-1"><Calendar size={12} />Joined {joinDate}</span>}
            </div>
          </div>
          {!editing && (
            <button onClick={startEdit} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-sky-600 bg-sky-50 rounded-xl hover:bg-sky-100 transition-colors"><Edit3 size={14} />Edit Profile</button>
          )}
        </div>
      </div>

      {/* Personal Information */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-900">Personal Information</h3>
          {editing && (
            <div className="flex items-center gap-2">
              <button onClick={() => setEditing(false)} className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"><X size={14} />Cancel</button>
              <button onClick={handleSave} disabled={loading} className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-sky-500 to-cyan-500 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-60">
                {loading ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}{loading ? "Saving..." : "Save"}
              </button>
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Full Name</label>
            {editing ? <input type="text" value={form.name} onChange={(e) => updateField("name", e.target.value)} className={inputCls} /> : <p className={readCls}>{user.name || "—"}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Email Address</label>
            <p className={`${readCls} text-slate-400`}>{user.email} <span className="text-xs text-slate-300">(cannot be changed)</span></p>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">ISD Code</label>
            {editing ? <SearchableSelect options={isdOpts} value={form.isd_code} onChange={(v) => updateField("isd_code", v)} placeholder="+91" /> : <p className={readCls}>{user.isd_code || "—"}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Mobile Number</label>
            {editing ? <input type="tel" value={form.mobile} onChange={(e) => updateField("mobile", e.target.value.replace(/\D/g, ""))} className={inputCls} /> : <p className={readCls}>{user.mobile || "—"}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Technology</label>
            {editing ? <SearchableSelect options={techOpts} value={form.technology} onChange={(v) => updateField("technology", v)} placeholder="Select" allowCustom /> : <p className={readCls}>{user.technology || "—"}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Country</label>
            {editing ? <SearchableSelect options={countryOpts} value={form.country} onChange={(v) => updateField("country", v)} placeholder="Select" /> : <p className={readCls}>{user.country || "—"}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">City</label>
            {editing ? <input type="text" value={form.city} onChange={(e) => updateField("city", e.target.value)} className={inputCls} /> : <p className={readCls}>{user.city || "—"}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
