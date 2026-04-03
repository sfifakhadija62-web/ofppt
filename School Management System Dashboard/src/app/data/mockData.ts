// Mock data store for the application
export interface Student {
  id: string;
  cin: string;
  firstName: string;
  lastName: string;
  group: string;
  photo: string;
  bacStatus: "original" | "provisional" | "definitive" | "none";
  bacWithdrawn: boolean;
  bacWithdrawalDate?: string;
  bacReturnDate?: string;
  cinCopy: boolean;
  photoProvided: boolean;
  email: string;
  phone: string;
  disciplinePoints: number; // Out of 10
  absences: number;
  lates: number;
  sanctions: Sanction[];
}

export interface Sanction {
  id: string;
  type: "mise_en_garde" | "avertissement" | "blame" | "exclusion";
  date: string;
  reason: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: "present" | "absent" | "late";
  notes?: string;
}

export interface Grade {
  id: string;
  studentId: string;
  module: string;
  cc?: number; // Contrôle Continu
  eem?: number; // Examen de fin de module
  eff?: number; // Examen de fin de formation
  moyenne?: number;
}

export interface Internship {
  id: string;
  studentId: string;
  company: string;
  startDate: string;
  endDate: string;
  supervisor: string;
  status: "pending" | "ongoing" | "completed";
}

export interface DocumentRequest {
  id: string;
  studentId: string;
  type: "attestation" | "releve" | "convocation";
  requestDate: string;
  status: "pending" | "ready" | "delivered";
  deliveryDate?: string;
}

// Mock Students Data
export const mockStudents: Student[] = [
  {
    id: "1",
    cin: "AB123456",
    firstName: "Youssef",
    lastName: "El Amrani",
    group: "DD201",
    photo: "https://i.pravatar.cc/150?img=12",
    bacStatus: "original",
    bacWithdrawn: false,
    cinCopy: true,
    photoProvided: true,
    email: "y.elamrani@gmail.com",
    phone: "0612345678",
    disciplinePoints: 8.5,
    absences: 2,
    lates: 6,
    sanctions: [],
  },
  {
    id: "2",
    cin: "CD789012",
    firstName: "Fatima",
    lastName: "Bennani",
    group: "DD201",
    photo: "https://i.pravatar.cc/150?img=5",
    bacStatus: "provisional",
    bacWithdrawn: true,
    bacWithdrawalDate: "2025-09-15",
    cinCopy: true,
    photoProvided: true,
    email: "f.bennani@gmail.com",
    phone: "0698765432",
    disciplinePoints: 10,
    absences: 0,
    lates: 0,
    sanctions: [],
  },
  {
    id: "3",
    cin: "EF345678",
    firstName: "Ahmed",
    lastName: "Cherkaoui",
    group: "DD201",
    photo: "https://i.pravatar.cc/150?img=33",
    bacStatus: "definitive",
    bacWithdrawn: false,
    cinCopy: true,
    photoProvided: false,
    email: "a.cherkaoui@gmail.com",
    phone: "0656781234",
    disciplinePoints: 6.0,
    absences: 5,
    lates: 8,
    sanctions: [
      {
        id: "s1",
        type: "mise_en_garde",
        date: "2026-02-15",
        reason: "Absences répétées",
      },
      {
        id: "s2",
        type: "avertissement",
        date: "2026-03-10",
        reason: "Comportement perturbateur",
      },
    ],
  },
  {
    id: "4",
    cin: "GH901234",
    firstName: "Salma",
    lastName: "Alaoui",
    group: "DD202",
    photo: "https://i.pravatar.cc/150?img=9",
    bacStatus: "original",
    bacWithdrawn: false,
    cinCopy: true,
    photoProvided: true,
    email: "s.alaoui@gmail.com",
    phone: "0623456789",
    disciplinePoints: 9.5,
    absences: 0,
    lates: 2,
    sanctions: [],
  },
  {
    id: "5",
    cin: "IJ567890",
    firstName: "Mehdi",
    lastName: "Tazi",
    group: "DD202",
    photo: "https://i.pravatar.cc/150?img=15",
    bacStatus: "provisional",
    bacWithdrawn: false,
    cinCopy: false,
    photoProvided: true,
    email: "m.tazi@gmail.com",
    phone: "0687654321",
    disciplinePoints: 7.5,
    absences: 3,
    lates: 4,
    sanctions: [],
  },
  {
    id: "6",
    cin: "KL234567",
    firstName: "Nadia",
    lastName: "Hamidi",
    group: "DD202",
    photo: "https://i.pravatar.cc/150?img=10",
    bacStatus: "original",
    bacWithdrawn: false,
    cinCopy: true,
    photoProvided: true,
    email: "n.hamidi@gmail.com",
    phone: "0645678901",
    disciplinePoints: 9.0,
    absences: 1,
    lates: 4,
    sanctions: [],
  },
];

// Mock Attendance Data
export const mockAttendance: AttendanceRecord[] = [
  {
    id: "a1",
    studentId: "1",
    date: "2026-04-03",
    status: "present",
  },
  {
    id: "a2",
    studentId: "2",
    date: "2026-04-03",
    status: "present",
  },
  {
    id: "a3",
    studentId: "3",
    date: "2026-04-03",
    status: "absent",
    notes: "Non justifié",
  },
];

// Mock Grades Data
export const mockGrades: Grade[] = [
  {
    id: "g1",
    studentId: "1",
    module: "Développement Web",
    cc: 15,
    eem: 16,
    moyenne: 15.5,
  },
  {
    id: "g2",
    studentId: "1",
    module: "Base de Données",
    cc: 14,
    eem: 15,
    moyenne: 14.5,
  },
  {
    id: "g3",
    studentId: "2",
    module: "Développement Web",
    cc: 18,
    eem: 17,
    moyenne: 17.5,
  },
];

// Mock Internships Data
export const mockInternships: Internship[] = [
  {
    id: "i1",
    studentId: "1",
    company: "Digital Solutions SARL",
    startDate: "2026-05-01",
    endDate: "2026-07-31",
    supervisor: "M. Rachid Benjelloun",
    status: "pending",
  },
  {
    id: "i2",
    studentId: "2",
    company: "Tech Innovation",
    startDate: "2026-05-01",
    endDate: "2026-07-31",
    supervisor: "Mme. Laila Fassi",
    status: "ongoing",
  },
];

// Mock Document Requests
export const mockDocumentRequests: DocumentRequest[] = [
  {
    id: "d1",
    studentId: "1",
    type: "attestation",
    requestDate: "2026-04-01",
    status: "ready",
  },
  {
    id: "d2",
    studentId: "3",
    type: "releve",
    requestDate: "2026-04-02",
    status: "pending",
  },
];

// Utility function to calculate discipline points
export function calculateDisciplinePoints(absences: number, lates: number): number {
  const basePoints = 10;
  const pointsLost = absences + Math.floor(lates / 4);
  return Math.max(0, basePoints - pointsLost);
}

// Utility function to determine sanction level
export function getSanctionLevel(points: number): string | null {
  if (points >= 8) return null;
  if (points >= 6) return "1ère Mise en garde";
  if (points >= 4) return "Avertissement";
  if (points >= 2) return "Blâme";
  return "Exclusion";
}
