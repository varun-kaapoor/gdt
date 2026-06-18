import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Unit1Page from './pages/Unit1Page'
import Unit2Page from './pages/Unit2Page'
import Unit3Page from './pages/Unit3Page'
import Unit4Page from './pages/Unit4Page'
import Unit5Page from './pages/Unit5Page'
import Unit6Page from './pages/Unit6Page'
import Unit7Page from './pages/Unit7Page'
import Unit8Page from './pages/Unit8Page'
import Unit9Page from './pages/Unit9Page'
import Unit10Page from './pages/Unit10Page'
import Unit11Page from './pages/Unit11Page'
import Unit12Page from './pages/Unit12Page'
import Unit13Page from './pages/Unit13Page'
import Unit14Page from './pages/Unit14Page'
import Unit15Page from './pages/Unit15Page'

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/unit-1"     element={<Unit1Page />} />
          <Route path="/unit-2"     element={<Unit2Page />} />
          <Route path="/unit-3"     element={<Unit3Page />} />
          <Route path="/unit-4"     element={<Unit4Page />} />
          <Route path="/unit-5"     element={<Unit5Page />} />
          <Route path="/unit-6"     element={<Unit6Page />} />
          <Route path="/unit-7"     element={<Unit7Page />} />
          <Route path="/unit-8"     element={<Unit8Page />} />
          <Route path="/unit-9"     element={<Unit9Page />} />
          <Route path="/unit-10"    element={<Unit10Page />} />
          <Route path="/unit-11"    element={<Unit11Page />} />
          <Route path="/unit-12"    element={<Unit12Page />} />
          <Route path="/unit-13"    element={<Unit13Page />} />
          <Route path="/unit-14"    element={<Unit14Page />} />
          <Route path="/unit-15"    element={<Unit15Page />} />
          <Route path="*"           element={<Home />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}
