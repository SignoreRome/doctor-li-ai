import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AccessibilityProvider } from './a11y/AccessibilityContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { PricePage } from './pages/PricePage';
import { RulesPage } from './pages/RulesPage';
import { SupervisoryPage } from './pages/SupervisoryPage';
import { LicensePage } from './pages/LicensePage';
import { RequisitesPage } from './pages/RequisitesPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <AccessibilityProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/price" element={<PricePage />} />
            <Route path="/rules" element={<RulesPage />} />
            <Route path="/supervisory" element={<SupervisoryPage />} />
            <Route path="/license" element={<LicensePage />} />
            <Route path="/requisites" element={<RequisitesPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AccessibilityProvider>
  );
}
