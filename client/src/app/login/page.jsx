"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { signIn } from "@/lib/auth-client";
import { useStore } from "@/context/StoreContext";

export default function LoginPage() {
  const router = useRouter();
  const { showToast } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error: authError } = await signIn.email({
        email,
        password,
      });

      if (authError) {
        setError(authError.message || "Invalid email or password.");
      } else {
        showToast("Welcome back to ZAYRA Atelier");
        router.push("/account");
        router.refresh();
      }
    } catch (err) {
      setError(
        err?.message ||
          "Unable to reach authentication server. Ensure Express API & MongoDB Atlas are running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-20 sm:px-6">
      <div className="rounded-3xl border border-hairline bg-paper p-8 sm:p-10 shadow-sm">
        <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta text-center">
          ZAYRA Atelier
        </p>
        <h1 className="mt-2 font-serif text-4xl text-obsidian text-center">Sign In</h1>
        <p className="mt-2 text-center text-xs text-stone">
          Access your synced wishlist, order history, and private drops.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="atelier@domain.com"
              className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 pr-11 text-sm focus:border-obsidian focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone hover:text-obsidian"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-obsidian py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-alabaster hover:bg-terracotta transition-colors disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Sign In"}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-stone">
          New to ZAYRA?{" "}
          <Link href="/register" className="font-medium text-obsidian underline underline-offset-4">
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  );
}
