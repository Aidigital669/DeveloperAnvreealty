"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Building2,
  Users,
  Briefcase,
  FileText,
  ImageIcon,
  Search,
  LogOut,
  Download,
  Loader2,
  Lock,
  ArrowLeft,
} from "lucide-react";

type TabId =
  | "dashboard"
  | "projects"
  | "investor"
  | "general"
  | "partnership"
  | "verticals"
  | "insights"
  | "media"
  | "seo";

interface SessionUser {
  userId: string;
  email: string;
  name: string;
  role: string;
}

export function AdminDashboardClient({
  initialUser,
  databaseConfigured,
}: {
  initialUser: SessionUser | null;
  databaseConfigured: boolean;
}) {
  const [user, setUser] = useState<SessionUser | null>(initialUser);
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [projects, setProjects] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [investorEnquiries, setInvestorEnquiries] = useState<any[]>([]);
  const [generalEnquiries, setGeneralEnquiries] = useState<any[]>([]);
  const [partnershipEnquiries, setPartnershipEnquiries] = useState<any[]>([]);
  const [verticals, setVerticals] = useState<any[]>([]);
  const [insights, setInsights] = useState<any[]>([]);
  const [media, setMedia] = useState<any[]>([]);
  const [seoSettings, setSeoSettings] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  async function loadAllAdminData() {
    setLoadingData(true);
    try {
      const [projRes, enqRes, contentRes] = await Promise.all([
        fetch("/api/admin/projects"),
        fetch("/api/admin/enquiries"),
        fetch("/api/admin/content"),
      ]);
      if (projRes.ok) {
        const d = await projRes.json();
        setProjects(d.projects || []);
        setCategories(d.categories || []);
      }
      if (enqRes.ok) {
        const d = await enqRes.json();
        setInvestorEnquiries(d.investor || []);
        setGeneralEnquiries(d.general || []);
        setPartnershipEnquiries(d.partnership || []);
      }
      if (contentRes.ok) {
        const d = await contentRes.json();
        setVerticals(d.verticals || []);
        setInsights(d.insights || []);
        setMedia(d.media || []);
        setSeoSettings(d.seoSettings || []);
      }
    } finally {
      setLoadingData(false);
    }
  }

  useEffect(() => {
    if (user && databaseConfigured) {
      loadAllAdminData();
    }
  }, [user, databaseConfigured]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Sign in failed.");
        return;
      }
      setUser(data.user);
    } catch {
      setAuthError("Unable to reach authentication service.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setUser(null);
  }

  async function toggleProjectPublish(id: string, current: boolean) {
    const res = await fetch("/api/admin/projects", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, isPublished: !current }),
    });
    if (res.ok) {
      setProjects((prev) =>
        prev.map((p) => (p.id === id ? { ...p, isPublished: !current } : p))
      );
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#1E4D42] text-[#F8F5EF] flex items-center justify-center p-6">
        <div className="w-full max-w-md border border-[#D8D2C6]/20 bg-[#163B32]/50 p-8 lg:p-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 border border-[#B9974F] flex items-center justify-center">
              <Lock className="w-4 h-4 text-[#B9974F]" />
            </div>
            <div>
              <p className="font-editorial text-2xl text-white">ANV REEALTY</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#B9974F]">
                Admin &amp; Mandate Console
              </p>
            </div>
          </div>

          {!databaseConfigured && (
            <div className="mb-6 p-4 border border-[#B9974F]/45 bg-[#1E4D42] text-xs text-[#D8D2C6]/85 leading-relaxed">
              <strong>PostgreSQL Not Yet Configured:</strong> Set{" "}
              <code className="text-[#B9974F]">DATABASE_URL</code> and{" "}
              <code className="text-[#B9974F]">JWT_SECRET</code> in{" "}
              <code className="text-[#B9974F]">.env</code>, run{" "}
              <code className="text-[#B9974F]">npx prisma db push</code> and{" "}
              <code className="text-[#B9974F]">npx tsx prisma/seed.ts</code> to
              enable live admin login.
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#D8D2C6]/80 mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@anvreealty.com"
                className="w-full bg-[#1E4D42] border border-[#D8D2C6]/25 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#B9974F]"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#D8D2C6]/80 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
                className="w-full bg-[#1E4D42] border border-[#D8D2C6]/25 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#B9974F]"
              />
            </div>
            {authError && (
              <p className="text-xs text-red-300 bg-red-950/40 border border-red-400/30 p-3">
                {authError}
              </p>
            )}
            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3.5 bg-[#B9974F] text-[#1E4D42] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#A4843F] flex items-center justify-center gap-2"
            >
              {authLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              Sign In to Admin Console
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#D8D2C6]/15">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs text-[#D8D2C6]/75 hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "projects", label: "Projects & Categories", icon: <Building2 className="w-4 h-4" /> },
    { id: "investor", label: "Investor Enquiries", icon: <Briefcase className="w-4 h-4" /> },
    { id: "general", label: "General Enquiries", icon: <Users className="w-4 h-4" /> },
    { id: "partnership", label: "Partnership Enquiries", icon: <Users className="w-4 h-4" /> },
    { id: "verticals", label: "Business Verticals", icon: <Briefcase className="w-4 h-4" /> },
    { id: "insights", label: "Insights & Articles", icon: <FileText className="w-4 h-4" /> },
    { id: "media", label: "Media Management", icon: <ImageIcon className="w-4 h-4" /> },
    { id: "seo", label: "SEO Management", icon: <Search className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EF] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 bg-[#1E4D42] text-[#F8F5EF] p-6 flex flex-col justify-between shrink-0">
        <div>
          <div className="pb-6 border-b border-[#D8D2C6]/15 mb-6">
            <p className="font-editorial text-2xl text-white">ANV REEALTY</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#B9974F] mt-1">
              {user.role} â€¢ {user.email}
            </p>
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs uppercase tracking-[0.12em] transition-colors ${
                  activeTab === item.id
                    ? "bg-[#B9974F] text-[#1E4D42] font-semibold"
                    : "text-[#D8D2C6]/80 hover:bg-[#163B32]"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-[#D8D2C6]/15 mt-8 space-y-2">
          <Link
            href="/"
            className="block px-4 py-2 text-xs text-[#D8D2C6]/80 hover:text-white"
          >
            â† View Live Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.12em] text-red-300 hover:bg-[#163B32]"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 overflow-x-auto">
        {loadingData && (
          <div className="flex items-center gap-2 text-xs text-[#5C6460] mb-4">
            <Loader2 className="w-4 h-4 animate-spin" />
            Loading records...
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="space-y-8">
            <h1 className="font-editorial text-4xl text-[#1E4D42]">
              Executive Overview
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { label: "Published Projects", value: projects.length },
                { label: "Investor Enquiries", value: investorEnquiries.length },
                { label: "Partnership Enquiries", value: partnershipEnquiries.length },
                { label: "General Enquiries", value: generalEnquiries.length },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border border-[#D8D2C6] bg-white p-6"
                >
                  <p className="text-xs uppercase tracking-[0.14em] text-[#5C6460]">
                    {stat.label}
                  </p>
                  <p className="font-editorial text-4xl text-[#1E4D42] mt-2 tabular-nums-clean">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "projects" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="font-editorial text-4xl text-[#1E4D42]">
                Projects &amp; Categories ({categories.length} categories)
              </h1>
            </div>
            <div className="border border-[#D8D2C6] bg-white overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#1E4D42] text-[#F8F5EF] uppercase tracking-[0.12em]">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Scale</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Published</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8D2C6]">
                  {projects.map((p) => (
                    <tr key={p.id}>
                      <td className="p-4 font-semibold text-[#1E4D42]">
                        {p.name}
                      </td>
                      <td className="p-4 text-[#5C6460]">{p.location}</td>
                      <td className="p-4">{p.category?.name}</td>
                      <td className="p-4">{p.scale}</td>
                      <td className="p-4">{p.statusLabel}</td>
                      <td className="p-4">
                        <button
                          type="button"
                          onClick={() => toggleProjectPublish(p.id, p.isPublished)}
                          className={`px-3 py-1 text-[11px] uppercase tracking-[0.12em] ${
                            p.isPublished
                              ? "bg-[#1E4D42] text-[#F8F5EF]"
                              : "border border-[#D8D2C6] text-[#5C6460]"
                          }`}
                        >
                          {p.isPublished ? "Published" : "Draft"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {(activeTab === "investor" ||
          activeTab === "general" ||
          activeTab === "partnership") && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="font-editorial text-4xl text-[#1E4D42] capitalize">
                {activeTab} Enquiries
              </h1>
              <a
                href={`/api/admin/enquiries?type=${activeTab}&format=csv`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E4D42] text-[#F8F5EF] text-xs uppercase tracking-[0.14em]"
              >
                <Download className="w-4 h-4" />
                Export CSV
              </a>
            </div>
            <div className="border border-[#D8D2C6] bg-white p-6 text-sm text-[#5C6460]">
              {activeTab === "investor" && (
                <p>Total Investor Corridor records: {investorEnquiries.length}</p>
              )}
              {activeTab === "general" && (
                <p>Total General Enquiry records: {generalEnquiries.length}</p>
              )}
              {activeTab === "partnership" && (
                <p>Total Partnership Enquiry records: {partnershipEnquiries.length}</p>
              )}
            </div>
          </div>
        )}

        {activeTab === "verticals" && (
          <div className="space-y-4">
            <h1 className="font-editorial text-4xl text-[#1E4D42]">
              Business Verticals ({verticals.length})
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {verticals.map((v) => (
                <div key={v.id} className="border border-[#D8D2C6] bg-white p-5">
                  <p className="font-editorial text-xl text-[#1E4D42]">{v.title}</p>
                  <p className="text-xs text-[#5C6460] mt-1">{v.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "insights" && (
          <div className="space-y-4">
            <h1 className="font-editorial text-4xl text-[#1E4D42]">
              Insights &amp; Articles ({insights.length})
            </h1>
            <div className="space-y-3">
              {insights.map((a) => (
                <div key={a.id} className="border border-[#D8D2C6] bg-white p-5">
                  <p className="font-editorial text-xl text-[#1E4D42]">{a.title}</p>
                  <p className="text-xs text-[#5C6460] mt-1">{a.category}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "media" && (
          <div className="space-y-4">
            <h1 className="font-editorial text-4xl text-[#1E4D42]">
              Media Management ({media.length})
            </h1>
            <p className="text-sm text-[#5C6460]">
              Manage architectural photographs, GLB models, and compressed video
              assets registered in PostgreSQL.
            </p>
          </div>
        )}

        {activeTab === "seo" && (
          <div className="space-y-4">
            <h1 className="font-editorial text-4xl text-[#1E4D42]">
              SEO Management ({seoSettings.length})
            </h1>
            <p className="text-sm text-[#5C6460]">
              Configure per-route meta titles, descriptions, canonical URLs, and
              Open Graph assets.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
