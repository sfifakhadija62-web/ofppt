import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import {
  ClipboardCheck,
  Users,
  TrendingUp,
  Calendar,
  CheckCircle,
} from "lucide-react";
import { mockStudents } from "../data/mockData";

export function FormateurDashboard() {
  const todayDate = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const groups = Array.from(new Set(mockStudents.map((s) => s.group)));
  const totalStudents = mockStudents.length;
  const todayPresence = 87; // Mock

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord</h1>
        <p className="text-gray-600 mt-1">
          Espace Formateur - {todayDate}
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white cursor-pointer hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Pointage du Jour</h3>
              <p className="text-blue-100 mb-4">
                Enregistrer les présences et absences
              </p>
              <Button
                variant="secondary"
                onClick={() => (window.location.href = "/formateur/attendance")}
              >
                <ClipboardCheck className="w-4 h-4 mr-2" />
                Accéder au Pointage
              </Button>
            </div>
            <ClipboardCheck className="w-16 h-16 opacity-20" />
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white cursor-pointer hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Saisie des Notes</h3>
              <p className="text-green-100 mb-4">
                Enregistrer les évaluations CC et EEM
              </p>
              <Button
                variant="secondary"
                onClick={() => (window.location.href = "/formateur/grades")}
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Saisir des Notes
              </Button>
            </div>
            <TrendingUp className="w-16 h-16 opacity-20" />
          </div>
        </Card>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Mes Groupes</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {groups.length}
              </p>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Stagiaires
              </p>
              <p className="text-3xl font-bold text-purple-600 mt-2">
                {totalStudents}
              </p>
            </div>
            <Users className="w-8 h-8 text-purple-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Présence Aujourd'hui
              </p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {todayPresence}%
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </Card>
      </div>

      {/* Groups Overview */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Mes Groupes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {groups.map((group) => {
            const groupStudents = mockStudents.filter((s) => s.group === group);
            return (
              <Card key={group} className="p-4 bg-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900">{group}</h3>
                  <span className="text-sm text-gray-600">
                    {groupStudents.length} stagiaires
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      (window.location.href = "/formateur/attendance")
                    }
                  >
                    <ClipboardCheck className="w-4 h-4 mr-1" />
                    Pointer
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => (window.location.href = "/formateur/grades")}
                  >
                    <TrendingUp className="w-4 h-4 mr-1" />
                    Notes
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Activité Récente
        </h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 border-l-4 border-blue-500 bg-gray-50">
            <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">
                Pointage effectué - DD201
              </p>
              <p className="text-xs text-gray-600">Aujourd'hui à 09:15</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 border-l-4 border-green-500 bg-gray-50">
            <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">
                Notes saisies - Module Développement Web
              </p>
              <p className="text-xs text-gray-600">Hier à 16:30</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
