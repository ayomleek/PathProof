import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Landing from './pages/Landing.jsx';
import Assess from './pages/Assess.jsx';
import WorkReady from './pages/WorkReady.jsx';
import Passport from './pages/Passport.jsx';
import Verify from './pages/Verify.jsx';
import Review from './pages/Review.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/assess" element={<Assess />} />
        <Route path="/workready" element={<WorkReady />} />
        <Route path="/passport" element={<Passport />} />
        <Route path="/verify/:id" element={<Verify />} />
        <Route path="/review" element={<Review />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
