import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { LoginPage } from "./pages/LoginPage";
import { AdminDashboard } from "./pages/AdminDashboard";
import { FormateurDashboard } from "./pages/FormateurDashboard";
import { StagiaireDashboard } from "./pages/StagiaireDashboard";
import { StudentsPage } from "./pages/StudentsPage";
import { AttendancePage } from "./pages/AttendancePage";
import { DisciplinePage } from "./pages/DisciplinePage";
import { DocumentsPage } from "./pages/DocumentsPage";
import { GradesPage } from "./pages/GradesPage";
import { InternshipsPage } from "./pages/InternshipsPage";
import { RequestsPage } from "./pages/RequestsPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    path: "/admin",
    element: <RootLayout role="admin" />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "students", element: <StudentsPage /> },
      { path: "discipline", element: <DisciplinePage /> },
      { path: "documents", element: <DocumentsPage /> },
      { path: "grades", element: <GradesPage /> },
      { path: "internships", element: <InternshipsPage /> },
    ],
  },
  {
    path: "/formateur",
    element: <RootLayout role="formateur" />,
    children: [
      { index: true, element: <FormateurDashboard /> },
      { path: "attendance", element: <AttendancePage /> },
      { path: "grades", element: <GradesPage /> },
    ],
  },
  {
    path: "/stagiaire",
    element: <RootLayout role="stagiaire" />,
    children: [
      { index: true, element: <StagiaireDashboard /> },
      { path: "requests", element: <RequestsPage /> },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
