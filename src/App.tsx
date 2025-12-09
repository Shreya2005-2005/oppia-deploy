import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './components/HomePage';
import { LearnerDashboard } from './components/LearnerDashboard';
import { CreatorDashboard } from './components/CreatorDashboard';
import { ExplorationEditor } from './components/ExplorationEditor';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/learner-dashboard" element={<LearnerDashboard />} />
        <Route path="/creator-dashboard" element={<CreatorDashboard />} />
        <Route path="/exploration-editor" element={<ExplorationEditor />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}