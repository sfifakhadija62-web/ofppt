import { useState } from "react";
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
import { FileText, Printer, Download, Plus } from "lucide-react";
import { mockDocumentRequests, mockStudents } from "../data/mockData";
import { toast } from "sonner";

export function DocumentsPage() {
  const [requests] = useState(mockDocumentRequests);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-500">En Attente</Badge>;
      case "ready":
        return <Badge className="bg-green-500">Prêt</Badge>;
      case "delivered":
        return <Badge className="bg-blue-500">Délivré</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getDocumentTypeName = (type: string) => {
    switch (type) {
      case "attestation":
        return "Attestation de Scolarité";
      case "releve":
        return "Relevé de Notes";
      case "convocation":
        return "Convocation EFF";
      default:
        return type;
    }
  };

  const handleGenerateDocument = (type: string) => {
    toast.success(`${getDocumentTypeName(type)} généré avec succès!`);
  };

  const handlePrintDocument = (requestId: string) => {
    toast.success("Document envoyé à l'imprimante");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Centre de Génération de Documents
          </h1>
          <p className="text-gray-600 mt-1">
            Gestion et génération des documents administratifs
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Dialog>
          <DialogTrigger asChild>
            <Card className="p-6 cursor-pointer hover:shadow-lg transition-shadow">
              <div className="flex flex-col items-center text-center">
                <div className="bg-blue-100 p-4 rounded-full mb-3">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">
                  Attestation de Scolarité
                </h3>
                <p className="text-xs text-gray-600">Générer une attestation</p>
              </div>
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Générer une Attestation de Scolarité</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-4">
                  Sélectionnez un stagiaire pour générer son attestation
                </p>
                <div className="max-h-60 overflow-y-auto space-y-2">
                  {mockStudents.map((student) => (
                    <button
                      key={student.id}
                      onClick={() => handleGenerateDocument("attestation")}
                      className="w-full p-3 bg-gray-50 hover:bg-blue-50 rounded-lg text-left transition-colors"
                    >
                      <p className="font-medium">
                        {student.firstName} {student.lastName}
                      </p>
                      <p className="text-xs text-gray-600">
                        {student.group} • {student.cin}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Card className="p-6 cursor-pointer hover:shadow-lg transition-shadow">
              <div className="flex flex-col items-center text-center">
                <div className="bg-green-100 p-4 rounded-full mb-3">
                  <FileText className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">Relevé de Notes</h3>
                <p className="text-xs text-gray-600">Générer un relevé</p>
              </div>
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Générer un Relevé de Notes</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-4">
                  Sélectionnez un stagiaire pour générer son relevé
                </p>
                <div className="max-h-60 overflow-y-auto space-y-2">
                  {mockStudents.map((student) => (
                    <button
                      key={student.id}
                      onClick={() => handleGenerateDocument("releve")}
                      className="w-full p-3 bg-gray-50 hover:bg-green-50 rounded-lg text-left transition-colors"
                    >
                      <p className="font-medium">
                        {student.firstName} {student.lastName}
                      </p>
                      <p className="text-xs text-gray-600">
                        {student.group} • {student.cin}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Card
          className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => handleGenerateDocument("convocation")}
        >
          <div className="flex flex-col items-center text-center">
            <div className="bg-purple-100 p-4 rounded-full mb-3">
              <FileText className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-1">Convocation EFF</h3>
            <p className="text-xs text-gray-600">Générer convocations</p>
          </div>
        </Card>

        <Card
          className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => handleGenerateDocument("pv")}
        >
          <div className="flex flex-col items-center text-center">
            <div className="bg-red-100 p-4 rounded-full mb-3">
              <FileText className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-1">PV de Déperdition</h3>
            <p className="text-xs text-gray-600">Générer PV</p>
          </div>
        </Card>
      </div>

      {/* Requests Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            Demandes de Documents
          </h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Exporter
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Stagiaire</TableHead>
                <TableHead>Type de Document</TableHead>
                <TableHead>Date de Demande</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => {
                const student = mockStudents.find(
                  (s) => s.id === request.studentId
                );
                return (
                  <TableRow key={request.id}>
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
                        <FileText className="w-4 h-4 text-gray-400" />
                        {getDocumentTypeName(request.type)}
                      </div>
                    </TableCell>
                    <TableCell>{request.requestDate}</TableCell>
                    <TableCell>{getStatusBadge(request.status)}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handlePrintDocument(request.id)}
                        >
                          <Printer className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleGenerateDocument(request.type)}
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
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
          Types de Documents Disponibles
        </h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>
            <strong>Attestation de Scolarité:</strong> Certifie que le stagiaire
            est inscrit à l'OFPPT
          </li>
          <li>
            <strong>Relevé de Notes:</strong> Récapitulatif des notes obtenues
            (CC, EEM, EFF)
          </li>
          <li>
            <strong>Convocation EFF:</strong> Convocation à l'examen de fin de
            formation
          </li>
          <li>
            <strong>PV de Déperdition:</strong> Procès-verbal pour abandon ou
            exclusion
          </li>
        </ul>
      </Card>
    </div>
  );
}
