import { useState } from 'react';
import { useUserLocal } from '../../hooks/useUserLocal';

const DashboardViewModel = () => {
  const { user } = useUserLocal();
  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    setLoading(true);
    // La lógica de logout se manejará en el componente
  };

  return {
    user,
    loading,
    handleLogout
  };
};

export default DashboardViewModel;
