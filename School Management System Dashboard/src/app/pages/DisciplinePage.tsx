import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { AlertTriangle, TrendingDown, TrendingUp } from "lucide-react";
import { mockStudents, getSanctionLevel } from "../data/mockData";

export function DisciplinePage() {
  const studentsByPoints = [...mockStudents].sort(
    (a, b) => a.disciplinePoints - b.disciplinePoints
  );

  const getSanctionBadge = (points: number) => {
    const level = getSanctionLevel(points);
    if (!level) return <Badge className="bg-green-500">Aucune</Badge>;
    if (level === "1ère Mise en garde")
      return <Badge className="bg-yellow-500">{level}</Badge>;
    if (level === "Avertissement")
      return <Badge className="bg-orange-500">{level}</Badge>;
    if (level === "Blâme")
      return <Badge className="bg-red-500">{level}</Badge>;
    return <Badge variant="destructive">{level}</Badge>;
  };

  const criticalCount = mockStudents.filter((s) => s.disciplinePoints < 4).length;
  const warningCount = mockStudents.filter(
    (s) => s.disciplinePoints >= 4 && s.disciplinePoints < 8
  ).length;
  const goodCount = mockStudents.filter((s) => s.disciplinePoints >= 8).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Gestion de la Discipline</h1>
        <p className="text-gray-600 mt-1">
          Suivi des points de discipline et sanctions
        </p>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Bon Comportement</h3>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-green-600">{goodCount}</p>
          <p className="text-xs text-gray-500 mt-1">≥ 8 points</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Avertissements</h3>
            <AlertTriangle className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-3xl font-bold text-orange-600">{warningCount}</p>
          <p className="text-xs text-gray-500 mt-1">4-7 points</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">Situations Critiques</h3>
            <TrendingDown className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl font-bold text-red-600">{criticalCount}</p>
          <p className="text-xs text-gray-500 mt-1">{"<"} 4 points</p>
        </Card>
      </div>

      {/* Discipline Table */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          État de la Discipline par Stagiaire
        </h2>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Stagiaire</TableHead>
                <TableHead>Groupe</TableHead>
                <TableHead>Points</TableHead>
                <TableHead>Absences</TableHead>
                <TableHead>Retards</TableHead>
                <TableHead>Niveau de Sanction</TableHead>
                <TableHead>Historique</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {studentsByPoints.map((student) => (
                <TableRow
                  key={student.id}
                  className={
                    student.disciplinePoints < 4
                      ? "bg-red-50"
                      : student.disciplinePoints < 8
                      ? "bg-orange-50"
                      : ""
                  }
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={student.photo}
                        alt={student.firstName}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-medium">
                          {student.firstName} {student.lastName}
                        </p>
                        <p className="text-xs text-gray-500">{student.cin}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{student.group}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-lg">
                          {student.disciplinePoints}
                        </span>
                        <span className="text-sm text-gray-500">/ 10</span>
                      </div>
                      <Progress
                        value={student.disciplinePoints * 10}
                        className="h-2"
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <span className="font-medium">{student.absences}</span>
                      <span className="text-xs text-gray-500">jours</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <span className="font-medium">{student.lates}</span>
                      <span className="text-xs text-gray-500">fois</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getSanctionBadge(student.disciplinePoints)}
                  </TableCell>
                  <TableCell>
                    {student.sanctions.length > 0 ? (
                      <div className="space-y-1">
                        {student.sanctions.map((sanction) => (
                          <div key={sanction.id} className="text-xs">
                            <span className="font-medium">
                              {sanction.type === "mise_en_garde" && "Mise en garde"}
                              {sanction.type === "avertissement" && "Avertissement"}
                              {sanction.type === "blame" && "Blâme"}
                              {sanction.type === "exclusion" && "Exclusion"}
                            </span>
                            <span className="text-gray-500"> • {sanction.date}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">Aucune</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Sanction Rules */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-bold text-blue-900 mb-3">
          Règlement de Discipline OFPPT
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
          <div>
            <h4 className="font-bold mb-2">Calcul des Points:</h4>
            <ul className="space-y-1">
              <li>• Base: 10 points</li>
              <li>• 1 jour d'absence = -1 point</li>
              <li>• 4 retards = -1 point</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">Niveaux de Sanction:</h4>
            <ul className="space-y-1">
              <li>• 6-7 points: 1ère Mise en garde</li>
              <li>• 4-5 points: Avertissement</li>
              <li>• 2-3 points: Blâme</li>
              <li>• {"<"} 2 points: Risque d'Exclusion</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
