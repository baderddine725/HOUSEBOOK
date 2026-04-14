import { useAuth as useAuthContext } from '../context/AuthContext';

const useAuth = () => {
  const { user, isAuthenticated, loading, error, register, login, logout, clearErrors } = useAuthContext();
  
  return {
    user,
    isAuthenticated,
    loading,
    error,
    register,
    login,
    logout,
    clearErrors,
  };
};

export default useAuth;