import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { CheckCircle, XCircle, Clock } from "lucide-react";
import { mockStudents, calculateDisciplinePoints } from "../data/mockData";
import { toast } from "sonner";

export function AttendancePage() {
  const [selectedGroup, setSelectedGroup] = useState("DD201");
  const [selectedDate] = useState(new Date().toISOString().split("T")[0]);
  
  // Track attendance state for each student
  const [attendance, setAttendance] = useState<Record<string, "present" | "absent" | "late">>(
    {}
  );

  const groups = Array.from(new Set(mockStudents.map((s) => s.group)));
  const studentsInGroup = mockStudents.filter((s) => s.group === selectedGroup);

  const handleToggleAttendance = (
    studentId: string,
    status: "present" | "absent" | "late"
  ) => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: prev[studentId] === status ? "present" : status,
    }));
  };

  const getAttendanceStatus = (studentId: string) => {
    return attendance[studentId] || "present";
  };

  const handleSaveAttendance = () => {
    toast.success("Pointage enregistré avec succès!");
  };

  const presentCount = studentsInGroup.filter(
    (s) => getAttendanceStatus(s.id) === "present"
  ).length;
  const absentCount = studentsInGroup.filter(
    (s) => getAttendanceStatus(s.id) === "absent"
  ).length;
  const lateCount = studentsInGroup.filter(
    (s) => getAttendanceStatus(s.id) === "late"
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Pointage Quotidien</h1>
        <p className="text-gray-600 mt-1">
          Gestion des présences et retards
        </p>
      </div>

      {/* Controls */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1">
            <label className="text-sm font-medium text-gray-700 block mb-2">
              Groupe
            </label>
            <Select value={selectedGroup} onValueChange={setSelectedGroup}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {groups.map((group) => (
                  <SelectItem key={group} value={group}>
                    {group}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <label className="text-sm font-medium text-gray-700 block mb-2">
              Date
            </label>
            <input
              type="date"
              value={selectedDate}
              readOnly
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
            />
          </div>
          <div className="flex gap-2 md:self-end">
            <Button
              onClick={handleSaveAttendance}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Enregistrer le Pointage
            </Button>
          </div>
        </div>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Présents</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                {presentCount}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Absents</p>
              <p className="text-2xl font-bold text-red-600 mt-1">
                {absentCount}
              </p>
            </div>
            <XCircle className="w-8 h-8 text-red-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">En Retard</p>
              <p className="text-2xl font-bold text-orange-600 mt-1">
                {lateCount}
              </p>
            </div>
            <Clock className="w-8 h-8 text-orange-500" />
          </div>
        </Card>
      </div>

      {/* Student List */}
      <Card className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Liste des Stagiaires - {selectedGroup}
        </h2>
        <div className="space-y-3">
          {studentsInGroup.map((student) => {
            const status = getAttendanceStatus(student.id);
            const currentPoints = calculateDisciplinePoints(
              student.absences + (status === "absent" ? 1 : 0),
              student.lates + (status === "late" ? 1 : 0)
            );
            
            return (
              <div
                key={student.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <img
                    src={student.photo}
                    alt={student.firstName}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">
                      {student.firstName} {student.lastName}
                    </p>
                    <p className="text-sm text-gray-600">
                      CIN: {student.cin} • Points: {currentPoints}/10
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant={status === "present" ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleToggleAttendance(student.id, "present")}
                    className={
                      status === "present"
                        ? "bg-green-600 hover:bg-green-700"
                        : ""
                    }
                  >
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Présent
                  </Button>
                  <Button
                    variant={status === "late" ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleToggleAttendance(student.id, "late")}
                    className={
                      status === "late"
                        ? "bg-orange-600 hover:bg-orange-700"
                        : ""
                    }
                  >
                    <Clock className="w-4 h-4 mr-1" />
                    Retard
                  </Button>
                  <Button
                    variant={status === "absent" ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleToggleAttendance(student.id, "absent")}
                    className={
                      status === "absent" ? "bg-red-600 hover:bg-red-700" : ""
                    }
                  >
                    <XCircle className="w-4 h-4 mr-1" />
                    Absent
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Legend */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <h3 className="font-bold text-blue-900 mb-2">Règles de Calcul</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• 4 retards = -1 point</li>
          <li>• 1 jour d'absence = -1 point</li>
          <li>• Base: 10 points</li>
          <li>• {"<"} 8 points: 1ère Mise en garde</li>
          <li>• {"<"} 6 points: Avertissement</li>
          <li>• {"<"} 4 points: Blâme</li>
          <li>• {"<"} 2 points: Exclusion</li>
        </ul>
      </Card>
    </div>
  );
}
