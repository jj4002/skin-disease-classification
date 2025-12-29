import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Diagnosis from './pages/Diagnosis';
import DiseaseDetail from './pages/DiseaseDetail';
import ConfidenceGuide from './pages/ConfidenceGuide';
import About from './pages/About';
import ModelSelectorDemo from './components/ModelSelectorDemo';
import History from './components/History';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chan-doan" element={<Diagnosis />} />
        <Route path="/lich-su" element={<History />} />
        <Route path="/benh/:id" element={<DiseaseDetail />} />
        <Route path="/do-tin-cay" element={<ConfidenceGuide />} />
        <Route path="/about" element={<About />} />
        <Route path="/tim-hieu-them" element={<About />} />
        <Route path="/demo" element={<ModelSelectorDemo />} />
      </Routes>
    </Router>
  );
}

export default App;
