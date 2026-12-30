import HomePage from './pages/HomePage.jsx'
import AnalyticsBentoDemo from './pages/AnalyticsBentoDemo.tsx'
import OrderPage from './pages/OrderPage.jsx'
import BiodataPage from './pages/BiodataPage.jsx'
import { Route, Routes } from 'react-router-dom'
import './App.css'

export default function App() {
  return <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/pesan/:slug" element={<OrderPage />} />
    <Route path="/biodata" element={<BiodataPage />} />
    <Route path="/analytics-demo" element={<AnalyticsBentoDemo />} />
  </Routes>
}
