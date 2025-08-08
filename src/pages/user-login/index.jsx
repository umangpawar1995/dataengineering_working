import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import MainHeader from '../../components/ui/MainHeader';

const UserLogin = () => {
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // Redirect if already logged in
  useEffect(() => {
    if (!loading && user) {
      const from = location.state?.from?.pathname || '/'
      navigate(from, { replace: true })
    }
  }, [user, loading, navigate, location])

  // redirect to questions page if accessed directly
  return (
    <div className="min-h-screen bg-gray-900">
      <MainHeader />
    </div>
  )
}

export default UserLogin