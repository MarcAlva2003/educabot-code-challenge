import { Routes, Route } from 'react-router-dom'
import { Dashboard } from './pages/Dashboard'
import { Enrollments } from './pages/Enrollments'
import { Settings } from './pages/Settings'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/enrollments" element={<Enrollments />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  )
}

export default App
