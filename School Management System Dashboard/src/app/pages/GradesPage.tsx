import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { GraduationCap, Plus, Edit } from "lucide-react";
import { mockStudents, mockGrades } from "../data/mockData";
import { toast } from "sonner";

export function GradesPage() {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  const handleSaveGrade = () => {
    toast.success("Note enregistrée avec succès!");
  };

  const calculateMoyenne = (cc?: number, eem?: number, eff?: number) => {
    if (eff !== undefined) return eff;
    if (cc !== undefined && eem !== undefined) {
      return (cc * 0.4 + eem * 0.6).toFixed(2);
    }
    return "N/A";
  };

  const getGradeBadge = (grade: number | undefined) => {
    if (grade === undefined) return <Badge variant="outline">-</Badge>;
    if (grade >= 16) return <Badge className="bg-green-600">{grade}</Badge>;
    if (grade >= 12) return <Badge className="bg-blue-600">{grade}</Badge>;
    if (grade >= 10) return <Badge className="bg-orange-500">{grade}</Badge>;
    return <Badge variant="destructive">{grade}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des Notes</h1>
          <p className="text-gray-600 mt-1">
            Saisie et consultation des notes (CC, EEM, EFF)
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Saisir des Notes
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Saisie de Notes</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">
                  Stagiaire
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                  <option value="">Sélectionnez un stagiaire</option>
                  {mockStudents.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.firstName} {student.lastName} - {student.group}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">
                  Module
                </label>
                <Input placeholder="Ex: Développement Web" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    CC (40%)
                  </label>
                  <Input type="number" min="0" max="20" placeholder="0-20" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    EEM (60%)
                  </label>
                  <Input type="number" min="0" max="20" placeholder="0-20" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    EFF
                  </label>
                  <Input type="number" min="0" max="20" placeholder="0-20" />
                </div>
              </div>

              <Button onClick={handleSaveGrade} className="w-full">
                Enregistrer la Note
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Moyenne Générale</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">14.2</p>
            </div>
            <GraduationCap className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
        <Card className="p-6">
          <div>
            <p className="text-sm font-medium text-gray-600">Taux de Réussite</p>
            <p className="text-3xl font-bold text-green-600 mt-2">92%</p>
          </div>
        </Card>
        <Card className="p-6">
          <div>
            <p className="text-sm font-medium text-gray-600">Modules Validés</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">18/20</p>
          </div>
        </Card>
        <Card className="p-6">
          <div>
            <p className="text-sm font-medium text-gray-600">En Difficulté</p>
            <p className="text-3xl font-bold text-orange-600 mt-2">3</p>
          </div>
        </Card>
      </div>

      {/* Grades by Student */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Notes par Stagiaire</h2>
        <div className="space-y-4">
          {mockStudents.slice(0, 3).map((student) => {
            const studentGrades = mockGrades.filter(
              (g) => g.studentId === student.id
            );
            return (
              <Card key={student.id} className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={student.photo}
                      alt={student.firstName}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-bold text-gray-900">
                        {student.firstName} {student.lastName}
                      </p>
                      <p className="text-sm text-gray-600">
                        {student.group} • {student.cin}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>

                {studentGrades.length > 0 ? (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Module</TableHead>
                          <TableHead>CC</TableHead>
                          <TableHead>EEM</TableHead>
                          <TableHead>EFF</TableHead>
                          <TableHead>Moyenne</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {studentGrades.map((grade) => (
                          <TableRow key={grade.id}>
                            <TableCell className="font-medium">
                              {grade.module}
                            </TableCell>
                            <TableCell>{getGradeBadge(grade.cc)}</TableCell>
                            <TableCell>{getGradeBadge(grade.eem)}</TableCell>
                            <TableCell>{getGradeBadge(grade.eff)}</TableCell>
                            <TableCell>
                              <Badge className="bg-blue-600">
                                {calculateMoyenne(grade.cc, grade.eem, grade.eff)}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 text-center py-4">
                    Aucune note enregistrée
                  </p>
                )}
              </Card>
            );
          })}
        </div>
      </Card>

      {/* Grading System Info */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <h3 className="font-bold text-blue-900 mb-2">Système de Notation OFPPT</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
          <div>
            <h4 className="font-bold mb-2">Composition de la Moyenne:</h4>
            <ul className="space-y-1">
              <li>• CC (Contrôle Continu): 40%</li>
              <li>• EEM (Examen de Fin de Module): 60%</li>
              <li>• EFF (Examen de Fin de Formation): Note finale</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">Barème:</h4>
            <ul className="space-y-1">
              <li>• 16-20: Très Bien</li>
              <li>• 12-15: Bien</li>
              <li>• 10-11: Passable</li>
              <li>• {"<"} 10: Échec</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
