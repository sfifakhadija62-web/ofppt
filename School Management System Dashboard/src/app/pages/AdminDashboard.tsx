import { Card } from "../components/ui/card";
import {
  Users,
  AlertTriangle,
  FileText,
  CheckCircle,
  TrendingUp,
  Clock,
} from "lucide-react";
import { mockStudents, mockDocumentRequests } from "../data/mockData";

export function AdminDashboard() {
  // Calculate KPIs
  const totalStudents = mockStudents.length;
  const missingDocs = mockStudents.filter(
    (s) => !s.cinCopy || !s.photoProvided || s.bacStatus === "none"
  ).length;
  const pendingRequests = mockDocumentRequests.filter(
    (r) => r.status === "pending"
  ).length;
  const disciplineAlerts = mockStudents.filter((s) => s.disciplinePoints < 8).length;

  const todayAttendance = 85; // Mock percentage

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord</h1>
        <p className="text-gray-600 mt-1">
          Vue d'ensemble - Surveillant Général
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Stagiaires</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {totalStudents}
              </p>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                Actifs
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Présence Aujourd'hui
              </p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {todayAttendance}%
              </p>
              <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Mise à jour continue
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Documents Manquants
              </p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {missingDocs}
              </p>
              <p className="text-xs text-orange-600 mt-1">Nécessite attention</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-full">
              <FileText className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Alertes Discipline
              </p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {disciplineAlerts}
              </p>
              <p className="text-xs text-red-600 mt-1">Points {"<"} 8/10</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Demandes en Attente
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium">Attestations de Scolarité</span>
              </div>
              <span className="text-sm font-bold text-blue-600">
                {pendingRequests}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium">Relevés de Notes</span>
              </div>
              <span className="text-sm font-bold text-green-600">0</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium">Convocations EFF</span>
              </div>
              <span className="text-sm font-bold text-purple-600">0</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Alertes Discipline Récentes
          </h2>
          <div className="space-y-3">
            {mockStudents
              .filter((s) => s.sanctions.length > 0)
              .slice(0, 3)
              .map((student) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-3 bg-red-50 rounded-lg"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {student.firstName} {student.lastName}
                    </p>
                    <p className="text-xs text-gray-600">{student.group}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-red-600">
                      {student.disciplinePoints}/10
                    </p>
                    <p className="text-xs text-gray-600">
                      {student.sanctions[student.sanctions.length - 1]?.type}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>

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
                Pointage effectué pour DD201
              </p>
              <p className="text-xs text-gray-600">Il y a 2 heures</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 border-l-4 border-green-500 bg-gray-50">
            <FileText className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">
                3 attestations générées
              </p>
              <p className="text-xs text-gray-600">Il y a 5 heures</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 border-l-4 border-orange-500 bg-gray-50">
            <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">
                Mise en garde émise - Ahmed Cherkaoui
              </p>
              <p className="text-xs text-gray-600">Hier</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
