import { Route, Routes } from 'react-router-dom';
import SiteLayout from '../components/layout/SiteLayout';
import { departments } from '../data/departments';
import AboutPage from '../pages/AboutPage';
import ContactPage from '../pages/ContactPage';
import DepartmentPage from '../pages/DepartmentPage';
import DepartmentServicesPage from '../pages/DepartmentServicesPage';
import DepartmentsPage from '../pages/DepartmentsPage';
import HomePage from '../pages/HomePage';
import LocationsPage from '../pages/LocationsPage';
import NotFoundPage from '../pages/NotFoundPage';
import OffersPage from '../pages/OffersPage';
import ResultsPage from '../pages/ResultsPage';
import ServiceDetailPage from '../pages/ServiceDetailPage';
import ServicesPage from '../pages/ServicesPage';
import TeamPage from '../pages/TeamPage';
import VerdiMenuPage from '../pages/VerdiMenuPage';
import VerdiPage from '../pages/VerdiPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="departments" element={<DepartmentsPage />} />
        <Route path="services" element={<ServicesPage />} />
        {departments.filter((department) => department.id !== 'verdi').map((department) => (
          <Route key={department.id} path={department.slug} element={<DepartmentPage department={department} />} />
        ))}
        <Route path=":department/services" element={<DepartmentServicesPage />} />
        <Route path=":department/services/:slug" element={<ServiceDetailPage />} />
        <Route path="verdi" element={<VerdiPage />} />
        <Route path="verdi/menu" element={<VerdiMenuPage />} />
        <Route path="offers" element={<OffersPage />} />
        <Route path="results" element={<ResultsPage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="locations" element={<LocationsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
