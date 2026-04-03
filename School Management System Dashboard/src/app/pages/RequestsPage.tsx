import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { FileText, Send, Clock, CheckCircle, Package } from "lucide-react";
import { toast } from "sonner";

interface Request {
  id: string;
  type: "attestation" | "releve" | "convocation";
  requestDate: string;
  status: "pending" | "ready" | "delivered";
  deliveryDate?: string;
}

export function RequestsPage() {
  const [requests, setRequests] = useState<Request[]>([
    {
      id: "1",
      type: "attestation",
      requestDate: "2026-04-01",
      status: "ready",
    },
    {
      id: "2",
      type: "releve",
      requestDate: "2026-03-28",
      status: "delivered",
      deliveryDate: "2026-03-30",
    },
  ]);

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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge className="bg-yellow-500 gap-1">
            <Clock className="w-3 h-3" />
            En Attente
          </Badge>
        );
      case "ready":
        return (
          <Badge className="bg-green-500 gap-1">
            <Package className="w-3 h-3" />
            Prêt à Retirer
          </Badge>
        );
      case "delivered":
        return (
          <Badge className="bg-blue-500 gap-1">
            <CheckCircle className="w-3 h-3" />
            Délivré
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleRequestDocument = (type: string) => {
    const newRequest: Request = {
      id: Date.now().toString(),
      type: type as "attestation" | "releve" | "convocation",
      requestDate: new Date().toISOString().split("T")[0],
      status: "pending",
    };
    setRequests([newRequest, ...requests]);
    toast.success(`Demande de ${getDocumentTypeName(type)} envoyée!`);
  };

  const pendingCount = requests.filter((r) => r.status === "pending").length;
  const readyCount = requests.filter((r) => r.status === "ready").length;
  const deliveredCount = requests.filter((r) => r.status === "delivered").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mes Demandes de Documents</h1>
        <p className="text-gray-600 mt-1">
          Demander et suivre vos documents administratifs
        </p>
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
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Prêts</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {readyCount}
              </p>
            </div>
            <Package className="w-8 h-8 text-green-600" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Délivrés</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {deliveredCount}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
      </div>

      {/* New Request Section */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Nouvelle Demande
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                  <p className="text-xs text-gray-600 mb-3">
                    Certifie que vous êtes inscrit
                  </p>
                  <Button size="sm" className="w-full">
                    <Send className="w-4 h-4 mr-2" />
                    Demander
                  </Button>
                </div>
              </Card>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Demande d'Attestation de Scolarité</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>À propos de ce document:</strong>
                  </p>
                  <p className="text-xs text-blue-700 mt-2">
                    L'attestation de scolarité certifie que vous êtes inscrit à
                    l'OFPPT pour l'année en cours. Ce document est souvent requis
                    pour les démarches administratives, bourses, ou réductions.
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-xs text-yellow-800">
                    <strong>Délai:</strong> Disponible sous 48 heures ouvrables
                  </p>
                </div>
                <Button
                  onClick={() => handleRequestDocument("attestation")}
                  className="w-full"
                >
                  Confirmer la Demande
                </Button>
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
                  <p className="text-xs text-gray-600 mb-3">
                    Récapitulatif de vos notes
                  </p>
                  <Button size="sm" className="w-full" variant="outline">
                    <Send className="w-4 h-4 mr-2" />
                    Demander
                  </Button>
                </div>
              </Card>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Demande de Relevé de Notes</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>À propos de ce document:</strong>
                  </p>
                  <p className="text-xs text-green-700 mt-2">
                    Le relevé de notes présente l'ensemble de vos résultats
                    académiques (CC, EEM, et moyennes) pour tous les modules
                    suivis.
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-xs text-yellow-800">
                    <strong>Délai:</strong> Disponible sous 48 heures ouvrables
                  </p>
                </div>
                <Button
                  onClick={() => handleRequestDocument("releve")}
                  className="w-full"
                >
                  Confirmer la Demande
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Card className="p-6 bg-gray-50 border-gray-200">
            <div className="flex flex-col items-center text-center">
              <div className="bg-gray-300 p-4 rounded-full mb-3">
                <FileText className="w-8 h-8 text-gray-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">Convocation EFF</h3>
              <p className="text-xs text-gray-600 mb-3">
                Sera générée automatiquement
              </p>
              <Button size="sm" className="w-full" disabled>
                Bientôt Disponible
              </Button>
            </div>
          </Card>
        </div>
      </Card>

      {/* Requests History */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Historique de Mes Demandes
        </h2>
        <div className="space-y-3">
          {requests.map((request) => (
            <div
              key={request.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {getDocumentTypeName(request.type)}
                  </p>
                  <p className="text-xs text-gray-600">
                    Demandé le {request.requestDate}
                    {request.deliveryDate &&
                      ` • Délivré le ${request.deliveryDate}`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {getStatusBadge(request.status)}
                {request.status === "ready" && (
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    Retirer
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Info */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <h3 className="font-bold text-blue-900 mb-2">
          Informations sur les Documents
        </h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>
            • Délai de traitement: 48 heures ouvrables après la demande
          </li>
          <li>
            • Vous serez notifié lorsque votre document sera prêt
          </li>
          <li>
            • Les documents doivent être retirés au bureau de la scolarité
          </li>
          <li>
            • Munissez-vous de votre carte d'étudiant pour le retrait
          </li>
        </ul>
      </Card>
    </div>
  );
}
