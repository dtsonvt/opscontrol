import { Navigate, Route, Routes } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useAuth } from "./authContext";
import Layout from "./components/Layout";
import AuthForm from "./pages/AuthForm";
import Overview from "./pages/Overview";
import Apps from "./pages/Apps";
import Registries from "./pages/Registries";
import Releases from "./pages/Releases";
import Settings from "./pages/Settings";
import ComingSoon from "./pages/ComingSoon";

export default function App() {
  const { user, needsSetup, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center text-slate-500 dark:text-slate-400">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-500 mb-3" />
        <p className="text-sm font-medium">Đang khởi tạo phiên làm việc...</p>
      </div>
    );
  }

  if (needsSetup) return <AuthForm mode="setup" />;
  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<AuthForm mode="login" />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Overview />} />
        <Route path="apps" element={<Apps />} />
        <Route path="registries" element={<Registries />} />
        <Route path="releases" element={<Releases />} />
        <Route path="settings" element={<Settings />} />
        <Route path="login" element={<Navigate to="/" replace />} />
        <Route path="*" element={<ComingSoon title="Không tìm thấy trang" />} />
      </Route>
    </Routes>
  );
}
