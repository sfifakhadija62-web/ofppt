import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import {
  GraduationCap,
  AlertTriangle,
  FileText,
  Calendar,
  TrendingUp,
} from "lucide-react";

export function StagiaireDashboard() {
  // Mock data for current student
  const currentStudent = {
    firstName: "Youssef",
    lastName: "El Amrani",
    cin: "AB123456",
    group: "DD201",
    photo: "https://i.pravatar.cc/150?img=12",
    disciplinePoints: 8.5,
    absences: 2,
    lates: 6,
    moyenne: 14.2,
  };

  const todayDate = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <img
          src={currentStudent.photo}
          alt={currentStudent.firstName}
          className="w-20 h-20 rounded-full object-cover"
        />
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Bienvenue, {currentStudent.firstName}!
          </h1>
          <p className="text-gray-600 mt-1">
            {currentStudent.group} • {todayDate}
          </p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Moyenne Générale
              </p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {currentStudent.moyenne}
              </p>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Bien
              </p>
            </div>
            <GraduationCap className="w-8 h-8 text-blue-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Points Discipline</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {currentStudent.disciplinePoints}
                <span className="text-lg text-gray-400">/10</span>
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-lg">
              ✓
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Absences</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">
                {currentStudent.absences}
              </p>
              <p className="text-xs text-gray-500 mt-1">jours</p>
            </div>
            <Calendar className="w-8 h-8 text-orange-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Retards</p>
              <p className="text-3xl font-bold text-yellow-600 mt-2">
                {currentStudent.lates}
              </p>
              <p className="text-xs text-gray-500 mt-1">fois</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-yellow-600" />
          </div>
        </Card>
      </div>

      {/* Discipline Details */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Mon État Disciplinaire
        </h2>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Points de Discipline
              </span>
              <span className="text-sm font-bold text-green-600">
                {currentStudent.disciplinePoints}/10
              </span>
            </div>
            <Progress
              value={currentStudent.disciplinePoints * 10}
              className="h-3"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                <span className="font-bold text-orange-900">
                  {currentStudent.absences} Absence(s)
                </span>
              </div>
              <p className="text-xs text-orange-700">
                Chaque absence = -1 point
              </p>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <span className="font-bold text-yellow-900">
                  {currentStudent.lates} Retard(s)
                </span>
              </div>
              <p className="text-xs text-yellow-700">
                4 retards = -1 point
              </p>
            </div>
          </div>

          {currentStudent.disciplinePoints < 8 && (
            <div className="p-4 bg-red-50 border-2 border-red-300 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="font-bold text-red-900">
                  Attention: Points en dessous de 8/10
                </span>
              </div>
              <p className="text-sm text-red-700">
                Vous risquez une sanction disciplinaire. Merci d'améliorer votre
                assiduité.
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Academic Performance */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Mes Résultats Académiques
        </h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Développement Web</p>
              <p className="text-xs text-gray-600">CC: 15 • EEM: 16</p>
            </div>
            <Badge className="bg-blue-600">15.5/20</Badge>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Base de Données</p>
              <p className="text-xs text-gray-600">CC: 14 • EEM: 15</p>
            </div>
            <Badge className="bg-blue-600">14.5/20</Badge>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Programmation Objet</p>
              <p className="text-xs text-gray-600">CC: 13 • EEM: 14</p>
            </div>
            <Badge className="bg-green-600">13.6/20</Badge>
          </div>
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Actions Rapides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => (window.location.href = "/stagiaire/requests")}
            className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg hover:bg-blue-100 transition-colors text-left"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-600" />
              <div>
                <p className="font-bold text-blue-900">Demander un Document</p>
                <p className="text-xs text-blue-700">
                  Attestation, relevé de notes...
                </p>
              </div>
            </div>
          </button>

          <div className="p-4 bg-gray-100 border-2 border-gray-200 rounded-lg text-left">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-gray-600" />
              <div>
                <p className="font-bold text-gray-900">Consulter l'Emploi du Temps</p>
                <p className="text-xs text-gray-600">Bientôt disponible</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Helpful Info */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <h3 className="font-bold text-blue-900 mb-2">Rappels Importants</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>
            • Maintenez un minimum de 8/10 points pour éviter les sanctions
          </li>
          <li>• Les documents demandés sont disponibles sous 48h</li>
          <li>• La moyenne de passage est de 10/20</li>
          <li>• Le stage de 2ème année est obligatoire (3 mois minimum)</li>
        </ul>
      </Card>
    </div>
  );
}
