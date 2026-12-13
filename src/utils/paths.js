import { departments } from '../data/departments';
import { services } from '../data/services';

export const departmentBySlug = (slug) => departments.find((department) => department.slug === slug);
export const departmentById = (id) => departments.find((department) => department.id === id);
export const serviceBySlug = (departmentId, slug) => services.find(
  (service) => service.departmentId === departmentId && service.slug === slug
);

export const pathForDepartment = (department) => `/${department.slug}`;
export const pathForDepartmentServices = (department) => `${pathForDepartment(department)}/services`;
export const pathForService = (service) => `${pathForDepartmentServices(departmentById(service.departmentId))}/${service.slug}`;
