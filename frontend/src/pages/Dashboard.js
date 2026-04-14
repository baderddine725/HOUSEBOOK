import React from 'react';
import useAuth from '../hooks/useAuth';
import OwnerDashboard from '../components/dashboard/OwnerDashboard';
import TenantDashboard from '../components/dashboard/TenantDashboard';
import Loading from '../components/common/Loading';

const Dashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Tableau de bord</h1>
      {user?.role === 'owner' ? <OwnerDashboard /> : <TenantDashboard />}
    </div>
  );
};

export default Dashboard;