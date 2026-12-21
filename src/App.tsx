import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/navigation/AppShell';
import { SettingsProvider } from './hooks/useSettings';
import { DashboardPage } from './pages/Dashboard/DashboardPage';
import { LearnPage } from './pages/Learn/LearnPage';
import { OpeningsPage } from './pages/Openings/OpeningsPage';
import { PlayPage } from './pages/Play/PlayPage';
import { AnalysisPage } from './pages/Analysis/AnalysisPage';
import { TacticsPage } from './pages/Tactics/TacticsPage';
import { ProgressPage } from './pages/Progress/ProgressPage';
import { HistoryPage } from './pages/History/HistoryPage';
import { SettingsPage } from './pages/Settings/SettingsPage';

export default function App() {
  return (
    <SettingsProvider>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<DashboardPage />} />
          <Route path="aprender" element={<LearnPage />} />
          <Route path="aberturas" element={<OpeningsPage />} />
          <Route path="jogar" element={<PlayPage />} />
          <Route path="analise" element={<AnalysisPage />} />
          <Route path="taticas" element={<TacticsPage />} />
          <Route path="progresso" element={<ProgressPage />} />
          <Route path="historico" element={<HistoryPage />} />
          <Route path="definicoes" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </SettingsProvider>
  );
}
