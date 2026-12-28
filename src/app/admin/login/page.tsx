import { Logo } from "@/components/logo";
import { AdminLoginForm } from "@/components/admin-login-form";
export default function AdminLogin(){return <section className="admin-surface min-h-screen bg-zinc-950 px-4 pb-24 pt-36"><div className="mx-auto max-w-md bg-white p-8 shadow-2xl"><Logo/><p className="eyebrow mt-10">Protected workspace</p><h1 className="font-serif text-4xl">Admin sign in</h1><p className="mt-3 text-sm leading-6 text-zinc-600">Use the administrator created by the secure seed command. Credentials are never stored in frontend code.</p><AdminLoginForm/></div></section>}

