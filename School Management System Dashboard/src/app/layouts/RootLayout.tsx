import { Outlet, useNavigate, useLocation } from "react-router";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  AlertTriangle,
  FileText,
  GraduationCap,
  Briefcase,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Button } from "../components/ui/button";

interface RootLayoutProps {
  role: "admin" | "formateur" | "stagiaire";
}

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

export function RootLayout({ role }: RootLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    navigate("/");
  };

  const getNavItems = (): NavItem[] => {
    const basePath = `/${role}`;
    
    switch (role) {
      case "admin":
        return [
          { label: "Tableau de Bord", path: basePath, icon: <LayoutDashboard className="w-5 h-5" /> },
          { label: "Gestion des Stagiaires", path: `${basePath}/students`, icon: <Users className="w-5 h-5" /> },
          { label: "Discipline", path: `${basePath}/discipline`, icon: <AlertTriangle className="w-5 h-5" /> },
          { label: "Documents", path: `${basePath}/documents`, icon: <FileText className="w-5 h-5" /> },
          { label: "Notes", path: `${basePath}/grades`, icon: <GraduationCap className="w-5 h-5" /> },
          { label: "Stages", path: `${basePath}/internships`, icon: <Briefcase className="w-5 h-5" /> },
        ];
      case "formateur":
        return [
          { label: "Tableau de Bord", path: basePath, icon: <LayoutDashboard className="w-5 h-5" /> },
          { label: "Pointage", path: `${basePath}/attendance`, icon: <ClipboardCheck className="w-5 h-5" /> },
          { label: "Notes", path: `${basePath}/grades`, icon: <GraduationCap className="w-5 h-5" /> },
        ];
      case "stagiaire":
        return [
          { label: "Tableau de Bord", path: basePath, icon: <LayoutDashboard className="w-5 h-5" /> },
          { label: "Demandes Documents", path: `${basePath}/requests`, icon: <FileText className="w-5 h-5" /> },
        ];
      default:
        return [];
    }
  };

  const getRoleLabel = () => {
    switch (role) {
      case "admin":
        return "Surveillant Général";
      case "formateur":
        return "Formateur";
      case "stagiaire":
        return "Stagiaire";
      default:
        return "";
    }
  };

  const navItems = getNavItems();

  const isActivePath = (path: string) => {
    if (path === `/${role}`) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-30">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
            <div>
              <h1 className="text-xl font-bold text-blue-600">Gesco-Digital</h1>
              <p className="text-sm text-gray-500">OFPPT - Système de Gestion Scolaire</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{getRoleLabel()}</p>
              <p className="text-xs text-gray-500">Connecté</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="w-4 h-4" />
              Déconnexion
            </Button>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 bottom-0 w-64 bg-white border-r border-gray-200 transition-transform duration-300 z-20 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActivePath(item.path)
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main
        className={`pt-20 transition-all duration-300 ${
          sidebarOpen ? "lg:pl-64" : "pl-0"
        }`}
      >
        <div className="p-6">
          <Outlet />
        </div>
      </main>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}