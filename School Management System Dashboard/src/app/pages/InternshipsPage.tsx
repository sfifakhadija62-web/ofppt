import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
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
import { Input } from "../components/ui/input";
import { Briefcase, Plus, Building2, Calendar } from "lucide-react";
import { mockInternships, mockStudents } from "../data/mockData";
import { toast } from "sonner";

export function InternshipsPage() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-500">En Attente</Badge>;
      case "ongoing":
        return <Badge className="bg-green-500">En Cours</Badge>;
      case "completed":
        return <Badge className="bg-blue-500">Terminé</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleSaveInternship = () => {
    toast.success("Stage enregistré avec succès!");
  };

  const pendingCount = mockInternships.filter((i) => i.status === "pending").length;
  const ongoingCount = mockInternships.filter((i) => i.status === "ongoing").length;
  const completedCount = mockInternships.filter(
    (i) => i.status === "completed"
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des Stages</h1>
          <p className="text-gray-600 mt-1">
            Suivi des stages en entreprise (2ème année)
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Affecter un Stage
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Affecter un Stage</DialogTitle>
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
                  Entreprise
                </label>
                <Input placeholder="Nom de l'entreprise" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    Date de Début
                  </label>
                  <Input type="date" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">
                    Date de Fin
                  </label>
                  <Input type="date" />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">
                  Encadrant Entreprise
                </label>
                <Input placeholder="Nom de l'encadrant" />
              </div>

              <Button onClick={handleSaveInternship} className="w-full">
                Enregistrer le Stage
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">En Attente</p>
              <p className="text-3xl font-bold text-yellow-600 mt-2">
                {pendingCount}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-yellow-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">En Cours</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {ongoingCount}
              </p>
            </div>
            <Briefcase className="w-8 h-8 text-green-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Terminés</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {completedCount}
              </p>
            </div>
            <Building2 className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
      </div>

      {/* Internships Table */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Liste des Stages
        </h2>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Stagiaire</TableHead>
                <TableHead>Entreprise</TableHead>
                <TableHead>Encadrant</TableHead>
                <TableHead>Période</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockInternships.map((internship) => {
                const student = mockStudents.find(
                  (s) => s.id === internship.studentId
                );
                return (
                  <TableRow key={internship.id}>
                    <TableCell>
                      {student && (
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
                            <p className="text-xs text-gray-500">
                              {student.group}
                            </p>
                          </div>
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-gray-400" />
                        <span className="font-medium">{internship.company}</span>
                      </div>
                    </TableCell>
                    <TableCell>{internship.supervisor}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>{internship.startDate}</p>
                        <p className="text-gray-500">{internship.endDate}</p>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(internship.status)}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        Détails
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Info */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <h3 className="font-bold text-blue-900 mb-2">
          À propos des Stages OFPPT
        </h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>
            • Les stages sont obligatoires pour les stagiaires de 2ème année
          </li>
          <li>
            • Durée minimale: 3 mois (généralement Mai à Juillet)
          </li>
          <li>
            • Un encadrant entreprise doit être désigné pour chaque stagiaire
          </li>
          <li>
            • Le rapport de stage est requis pour la validation du diplôme
          </li>
        </ul>
      </Card>
    </div>
  );
}
