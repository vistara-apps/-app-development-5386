import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import RobotAdvisor from './pages/RobotAdvisor'
import WorkflowGuide from './pages/WorkflowGuide'
import Analytics from './pages/Analytics'
import Login from './pages/Login'
import { User } from './types'

function App() {
  const [user, setUser] = useState<User | null>(null)

  if (!user) {
    return <Login onLogin={setUser} />
  }

  return (
    <Layout user={user} onLogout={() => setUser(null)}>
      <Routes>
        <Route path="/" element={<Dashboard user={user} />} />
        <Route path="/advisor" element={<RobotAdvisor user={user} />} />
        <Route path="/workflow" element={<WorkflowGuide user={user} />} />
        <Route path="/analytics" element={<Analytics user={user} />} />
      </Routes>
    </Layout>
  )
}

export default App