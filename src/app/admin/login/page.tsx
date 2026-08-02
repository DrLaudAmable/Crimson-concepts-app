import { loginAdmin } from "@/app/admin/actions";
import Logomark from "@/components/Logomark";

export default function AdminLoginPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <main className="min-h-screen bg-cream flex flex-col justify-center px-7 max-w-md mx-auto">
      <div className="mb-8">
        <Logomark size={36} />
        <div className="text-[11px] font-mono text-crimson font-medium mt-5 mb-2">Studio Access</div>
        <h1 className="font-display text-3xl mb-2">Crimson Studio</h1>
        <p className="text-sm text-muted">Internal tool — manage clients, sessions, and payments.</p>
      </div>

      <form action={loginAdmin} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-ink mb-2">Studio Password</label>
          <input className="input-field" type="password" name="password" required autoFocus />
        </div>
        {searchParams.error && (
          <p className="text-sm text-crimson-dark">Wrong password — try again.</p>
        )}
        <button type="submit" className="pill-btn w-full mt-2">
          Enter Studio
        </button>
      </form>
    </main>
  );
}
