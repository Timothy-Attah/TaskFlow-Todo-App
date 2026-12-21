import { auth } from "@/lib/auth";
import { logout } from "@/actions/auth";
import { FiLogOut, FiCheckSquare } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";

export default async function Navbar() {
  const session = await auth();

  if (!session?.user) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
            <FiCheckSquare className="text-white text-lg" />
          </div>
          <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">
            TaskFlow
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          <div className="hidden sm:flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            {session.user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={session.user.image}
                alt=""
                className="w-8 h-8 rounded-full border border-slate-300 dark:border-slate-600"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-semibold text-slate-700 dark:text-white">
                {(session.user.name?.[0] || session.user.email?.[0] || "U").toUpperCase()}
              </div>
            )}
            <span className="max-w-[140px] truncate">
              {session.user.name || session.user.email}
            </span>
          </div>

          <form action={logout}>
            <button
              type="submit"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title="Sign out"
            >
              <FiLogOut />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
