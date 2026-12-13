import { useLocation } from 'react-router-dom';
import { departmentBySlug, serviceBySlug } from '../utils/paths';
import { inquiryMessage, openWhatsApp, whatsappUrl } from '../utils/whatsapp';

export default function useWhatsApp() {
  const { pathname } = useLocation();
  const [departmentSlug, section, serviceSlug] = pathname.split('/').filter(Boolean);
  const department = departmentBySlug(departmentSlug);
  const service = department && section === 'services' && serviceSlug
    ? serviceBySlug(department.id, serviceSlug)
    : undefined;

  function resolveMessage({ message, department: departmentName, service: serviceName } = {}) {
    return message ?? inquiryMessage({
      department: departmentName ?? department?.name,
      service: serviceName ?? service?.name,
    });
  }

  return {
    department,
    service,
    href: options => whatsappUrl(resolveMessage(options)),
    open: options => openWhatsApp(resolveMessage(options)),
  };
}
