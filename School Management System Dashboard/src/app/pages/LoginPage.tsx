import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { GraduationCap } from "lucide-react";

export function LoginPage() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<string>("");

  const roles = [
    {
      id: "admin",
      title: "Surveillant Général",
      description: "Accès complet - Gestion des stagiaires, discipline, documents",
      color: "bg-blue-600",
    },
    {
      id: "formateur",
      title: "Formateur",
      description: "Pointage quotidien et évaluation des modules",
      color: "bg-green-600",
    },
    {
      id: "stagiaire",
      title: "Stagiaire",
      description: "Auto-suivi et demandes administratives",
      color: "bg-purple-600",
    },
  ];

  const handleLogin = () => {
    if (selectedRole) {
      navigate(`/${selectedRole}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-600 p-4 rounded-full">
              <GraduationCap className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Gesco-Digital</h1>
          <p className="text-gray-600">
            Système de Gestion Scolaire OFPPT
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Mode Démo - Sélectionnez un profil pour continuer
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`p-6 rounded-lg border-2 transition-all ${
                selectedRole === role.id
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-blue-300"
              }`}
            >
              <div
                className={`w-12 h-12 ${role.color} rounded-full mx-auto mb-4 flex items-center justify-center`}
              >
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{role.title}</h3>
              <p className="text-sm text-gray-600">{role.description}</p>
            </button>
          ))}
        </div>

        <Button
          onClick={handleLogin}
          disabled={!selectedRole}
          className="w-full bg-blue-600 hover:bg-blue-700"
          size="lg"
        >
          Accéder au Système
        </Button>

        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-xs text-yellow-800 text-center">
            <strong>Note:</strong> Cette version est une démonstration avec des données fictives.
            Pour un système en production, une authentification sécurisée et une base de données sont nécessaires.
          </p>
        </div>
      </Card>
    </div>
  );
}
