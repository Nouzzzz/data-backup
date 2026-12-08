import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Success from './pages/Success.jsx';
import Cancel from './pages/Cancel.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/success" element={<Success />} />
      <Route path="/cancel" element={<Cancel />} />
    </Routes>
  );
}
