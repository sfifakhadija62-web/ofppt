import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Badge } from "../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Search, Edit, FileText, AlertTriangle, CheckCircle, X } from "lucide-react";
import { mockStudents } from "../data/mockData";
import { toast } from "sonner";

export function StudentsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("all");

  const groups = ["all", ...Array.from(new Set(mockStudents.map((s) => s.group)))];

  const filteredStudents = mockStudents.filter((student) => {
    const matchesSearch =
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.cin.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGroup =
      selectedGroup === "all" || student.group === selectedGroup;
    return matchesSearch && matchesGroup;
  });

  const getBacStatusBadge = (status: string) => {
    switch (status) {
      case "original":
        return <Badge className="bg-green-500">Original</Badge>;
      case "provisional":
        return <Badge className="bg-yellow-500">Provisoire</Badge>;
      case "definitive":
        return <Badge className="bg-blue-500">Définitif</Badge>;
      default:
        return <Badge variant="destructive">Manquant</Badge>;
    }
  };

  const handleWithdrawBac = (studentId: string) => {
    toast.success("Retrait du baccalauréat enregistré");
  };

  const handleReturnBac = (studentId: string) => {
    toast.success("Retour du baccalauréat enregistré");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des Stagiaires</h1>
          <p className="text-gray-600 mt-1">
            Suivi des dossiers et documents administratifs
          </p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          Ajouter un Stagiaire
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Rechercher par nom, CIN..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            {groups.map((group) => (
              <Button
                key={group}
                variant={selectedGroup === group ? "default" : "outline"}
                onClick={() => setSelectedGroup(group)}
                size="sm"
              >
                {group === "all" ? "Tous" : group}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Students Table */}
      <Card className="p-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Photo</TableHead>
                <TableHead>Nom Complet</TableHead>
                <TableHead>CIN</TableHead>
                <TableHead>Groupe</TableHead>
                <TableHead>Baccalauréat</TableHead>
                <TableHead>Copie CIN</TableHead>
                <TableHead>Photo</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <img
                      src={student.photo}
                      alt={student.firstName}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  </TableCell>
                  <TableCell className="font-medium">
                    {student.firstName} {student.lastName}
                  </TableCell>
                  <TableCell>{student.cin}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{student.group}</Badge>
                  </TableCell>
                  <TableCell>{getBacStatusBadge(student.bacStatus)}</TableCell>
                  <TableCell>
                    {student.cinCopy ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <X className="w-5 h-5 text-red-500" />
                    )}
                  </TableCell>
                  <TableCell>
                    {student.photoProvided ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <X className="w-5 h-5 text-red-500" />
                    )}
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <FileText className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>
                            Dossier de {student.firstName} {student.lastName}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm font-medium text-gray-600">CIN</p>
                              <p className="text-base font-bold">{student.cin}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-600">Groupe</p>
                              <p className="text-base font-bold">{student.group}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-600">Email</p>
                              <p className="text-base">{student.email}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-600">
                                Téléphone
                              </p>
                              <p className="text-base">{student.phone}</p>
                            </div>
                          </div>

                          <div className="border-t pt-4">
                            <h3 className="font-bold text-gray-900 mb-3">
                              État du Baccalauréat
                            </h3>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm">Statut</span>
                                {getBacStatusBadge(student.bacStatus)}
                              </div>
                              {student.bacWithdrawn ? (
                                <>
                                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                    <div className="flex items-center gap-2 mb-2">
                                      <AlertTriangle className="w-4 h-4 text-yellow-600" />
                                      <span className="text-sm font-medium text-yellow-800">
                                        Baccalauréat Retiré
                                      </span>
                                    </div>
                                    <p className="text-xs text-gray-600">
                                      Date de retrait: {student.bacWithdrawalDate}
                                    </p>
                                  </div>
                                  <Button
                                    onClick={() => handleReturnBac(student.id)}
                                    className="w-full"
                                    variant="outline"
                                  >
                                    Enregistrer le Retour
                                  </Button>
                                </>
                              ) : (
                                <Button
                                  onClick={() => handleWithdrawBac(student.id)}
                                  className="w-full"
                                  variant="outline"
                                >
                                  Enregistrer le Retrait
                                </Button>
                              )}
                            </div>
                          </div>

                          <div className="border-t pt-4">
                            <h3 className="font-bold text-gray-900 mb-3">
                              Documents du Dossier
                            </h3>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <span className="text-sm">Copie CIN</span>
                                {student.cinCopy ? (
                                  <Badge className="bg-green-500">✓ Fourni</Badge>
                                ) : (
                                  <Badge variant="destructive">Manquant</Badge>
                                )}
                              </div>
                              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <span className="text-sm">Photo d'identité</span>
                                {student.photoProvided ? (
                                  <Badge className="bg-green-500">✓ Fourni</Badge>
                                ) : (
                                  <Badge variant="destructive">Manquant</Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
