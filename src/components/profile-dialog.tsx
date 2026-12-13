"use client";

import { Check, Pizza, X } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

type ProfileDialogContextValue = {
  openProfileDialog: () => void;
};

const ProfileDialogContext = createContext<ProfileDialogContextValue>({
  openProfileDialog: () => {},
});

export function ProfileDialogProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openProfileDialog = useCallback(() => setOpen(true), []);

  return (
    <ProfileDialogContext.Provider value={{ openProfileDialog }}>
      {children}
      <ProfileDialog open={open} onOpenChange={setOpen} />
    </ProfileDialogContext.Provider>
  );
}

export function useProfileDialog() {
  return useContext(ProfileDialogContext);
}

function ProfileDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);

  const fullName = session?.user?.name ?? "";
  const email = session?.user?.email ?? "";
  const role = (session?.user as { role?: string } | undefined)?.role;

  // Reset the field every time the dialog opens
  useEffect(() => {
    if (open) setName(fullName);
  }, [open, fullName]);

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextName = name.trim();
    if (!nextName || nextName === fullName || saving) {
      if (nextName === fullName) onOpenChange(false);
      return;
    }

    setSaving(true);
    const { error } = await authClient.updateUser({ name: nextName });
    setSaving(false);

    if (error) {
      toast.add({
        type: "error",
        title: "Could not save your name",
        description: error.message ?? "Please try again.",
      });
      return;
    }

    toast.add({
      type: "success",
      title: "Profile updated",
      description: "Your name has been saved.",
    });
    onOpenChange(false);
    router.refresh();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-black/45"
        className="max-w-[34rem] rounded-3xl bg-cream p-6 text-[#241a15] shadow-[0_40px_80px_-24px_rgba(20,12,6,0.75)] ring-0 sm:p-8"
      >
        {/* Logo + close */}
        <div className="flex items-start justify-between">
          <span className="grid size-11 place-items-center rounded-xl bg-tomato shadow-[0_10px_24px_-12px_rgba(228,87,46,0.9)]">
            <Pizza
              className="size-6 text-cream"
              strokeWidth={2.25}
              aria-hidden="true"
            />
          </span>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close profile settings"
            className="-m-2 rounded-full p-2 text-[#241a15] transition-colors hover:bg-[#241a15]/5"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>

        <DialogTitle className="mt-5 font-display text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.1] font-medium">
          A little about you
        </DialogTitle>
        <DialogDescription className="sr-only">
          Update your display name. Email and account type cannot be changed
          here.
        </DialogDescription>

        <form className="mt-6" onSubmit={handleSave}>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="profile-name"
                className="text-sm font-semibold text-[#241a15]"
              >
                Full name
              </label>
              <input
                id="profile-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your full name"
                className="mt-2 h-11 w-full rounded-lg border border-[#e7ded0] bg-white px-4 text-base text-[#241a15] outline-none transition-shadow placeholder:text-[#9c948b] focus:border-tomato focus:ring-4 focus:ring-tomato/15"
              />
            </div>

            <div>
              <label
                htmlFor="profile-email"
                className="text-sm font-semibold text-[#241a15]"
              >
                Email
              </label>
              <input
                id="profile-email"
                name="email"
                type="email"
                readOnly
                disabled
                value={email}
                className="mt-2 h-11 w-full cursor-not-allowed rounded-lg border border-transparent bg-[#f1ece3] px-4 text-base text-[#6b635c] outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="profile-role"
                className="text-sm font-semibold text-[#241a15]"
              >
                Account type
              </label>
              <input
                id="profile-role"
                name="role"
                type="text"
                readOnly
                disabled
                value={role || "Customer"}
                className="mt-2 h-11 w-full cursor-not-allowed rounded-lg border border-transparent bg-[#f1ece3] px-4 text-base text-[#6b635c] outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-tomato text-base font-bold text-cream shadow-[0_16px_32px_-16px_rgba(228,87,46,0.9)] transition-colors hover:bg-[#d14a24] active:bg-[#c2431f] disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save changes"}
            <Check className="size-4" aria-hidden="true" />
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
