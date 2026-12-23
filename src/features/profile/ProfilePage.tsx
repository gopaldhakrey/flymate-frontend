import { useState } from "react";
import { UserRound, Mail, Phone, Pencil, ShieldCheck, X, Check, Loader2 } from "lucide-react";
import { useAuth } from "../auth/context/AuthContext";
import { profileApi } from "./profileApi";

const ProfilePage = () => {
  const { user, updateUser } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const initials = (user?.fullName ?? "Passenger")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleCancel = () => {
    setFullName(user?.fullName ?? "");
    setPhone(user?.phone ?? "");
    setError("");
    setSuccess("");
    setIsEditing(false);
  };

  const handleSave = async () => {
    setError("");
    setSuccess("");

    if (!fullName.trim()) {
      setError("Full name is required.");
      return;
    }

    try {
      setIsSaving(true);

      const updatedUser = await profileApi.update({
        fullName: fullName.trim(),
        phone: phone.trim() || null,
      });

      updateUser(updatedUser);
      setFullName(updatedUser.fullName);
      setPhone(updatedUser.phone ?? "");
      setIsEditing(false);
      setSuccess("Your profile has been updated successfully.");
    } catch (err: any) {
      const message = err.response?.data?.detail
        || err.response?.data?.message
        || err.response?.data?.error;

      setError(message || "Unable to update your profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#17365d]">My Profile</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your personal information and account details.
        </p>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-5 border-b border-slate-100 bg-slate-50/70 p-6 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e8eff8] text-2xl font-semibold text-[#17365d]">
            {initials}
          </div>

          <div className="flex-1">
            <h2 className="text-xl font-semibold text-slate-900">
              {user?.fullName || "Passenger"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">FlyMate Passenger</p>
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              <ShieldCheck size={14} />
              Registered passenger
            </div>
          </div>

          {!isEditing && (
            <button
              onClick={() => {
                setFullName(user?.fullName ?? "");
                setPhone(user?.phone ?? "");
                setError("");
                setSuccess("");
                setIsEditing(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              <Pencil size={15} />
              Edit profile
            </button>
          )}
        </div>

        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-base font-semibold text-slate-900">
              Personal information
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Your contact details used for your FlyMate account.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <UserRound size={16} className="text-slate-400" />
                Full name
              </label>
              <input
                value={isEditing ? fullName : user?.fullName ?? ""}
                onChange={(event) => setFullName(event.target.value)}
                readOnly={!isEditing}
                maxLength={100}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none focus:border-[#315b8a] focus:ring-2 focus:ring-[#315b8a]/10 read-only:cursor-default"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <Mail size={16} className="text-slate-400" />
                Email address
              </label>
              <input
                value={user?.email ?? ""}
                readOnly
                className="w-full cursor-default rounded-lg border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-500 outline-none"
              />
              <p className="mt-1.5 text-xs text-slate-400">
                Email address cannot be changed here.
              </p>
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <Phone size={16} className="text-slate-400" />
                Phone number
              </label>
              <input
                type="tel"
                value={isEditing ? phone : user?.phone ?? ""}
                onChange={(event) => setPhone(event.target.value)}
                readOnly={!isEditing}
                placeholder="Enter phone number"
                maxLength={16}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none focus:border-[#315b8a] focus:ring-2 focus:ring-[#315b8a]/10 read-only:cursor-default"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {success && (
            <p role="status" className="mt-5 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {success}
            </p>
          )}

          {isEditing && (
            <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                onClick={handleCancel}
                disabled={isSaving}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                <X size={15} />
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="inline-flex items-center gap-2 rounded-lg bg-[#17365d] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#244b78] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSaving ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
                {isSaving ? "Saving..." : "Save changes"}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProfilePage;
