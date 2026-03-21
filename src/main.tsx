import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import ServiceDetailPage from './pages/service-detail-page.tsx'
import IndustryDetailPage from './pages/industry-detail-page.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} />
        <Route path="/industries/:industrySlug" element={<IndustryDetailPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
