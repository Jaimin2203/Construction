import { AdminNav } from "@/components/admin-nav";
export default function AdminLayout({children}:{children:React.ReactNode}){return <section className="admin-surface bg-[#f5f3ee] pb-24 pt-32"><div className="shell grid overflow-hidden bg-white shadow-xl lg:grid-cols-[250px_1fr]"><AdminNav/><div className="min-w-0 p-6 md:p-10">{children}</div></div></section>}

