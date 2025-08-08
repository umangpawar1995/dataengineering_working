import React, { useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
 import Routes from'./Routes';

function App() {
  useEffect(() => {
    // Remove any mock data or static initialization here
    // All data will now come from Supabase
  }, [])

  return (
    <AuthProvider>
      <Routes />
    </AuthProvider>
  )
}

export default App