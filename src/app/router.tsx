import { Route, Routes } from 'react-router-dom';
import MainShop from '@/pages/MainShop';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainShop />} />
    </Routes>
  );
}

export default AppRoutes;
