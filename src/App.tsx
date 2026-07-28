import { Routes, Route } from 'react-router-dom'
import Layout from './components/site/Layout'
import HomePage from './pages/HomePage'
import AllComponentsPage from './pages/AllComponentsPage'
import ComponentPage from './pages/ComponentPage'
import DesignSystemPage from './pages/DesignSystemPage'
import CategoryPage from './pages/CategoryPage'
import AboutPage from './pages/AboutPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/components" element={<AllComponentsPage />} />
        <Route path="/components/:slug" element={<ComponentPage />} />
        <Route path="/systems/:systemId" element={<DesignSystemPage />} />
        <Route path="/category/:categoryId" element={<CategoryPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Route>
    </Routes>
  )
}
