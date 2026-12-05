import { Route, Routes } from 'react-router-dom'
import SetupPage from './pages/SetupPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<SetupPage />} />
      <Route
        path="*"
        element={
          <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6">
            <h1 className="text-3xl font-semibold text-stone-900">Page not found</h1>
            <p className="mt-2 text-stone-600">This route has not been added yet.</p>
          </main>
        }
      />
    </Routes>
  )
}

export default App
