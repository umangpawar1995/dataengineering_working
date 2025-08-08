import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import MainHeader from '../../components/ui/MainHeader';

const UserRegistration = () => {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  // Redirect if already logged in
  useEffect(() => {
    if (!loading && user) {
      navigate('/', { replace: true })
    }
  }, [user, loading, navigate])

  return (
    <div className="min-h-screen bg-gray-900">
      <MainHeader />
    </div>
  )
}

export default UserRegistration