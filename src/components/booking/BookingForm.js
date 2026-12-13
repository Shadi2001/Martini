import { useState } from 'react';
import { departments } from '../../data/departments';
import { locations } from '../../data/locations';
import { meals } from '../../data/meals';
import { services } from '../../data/services';
import { departmentById } from '../../utils/paths';
import { bookingMessage, openWhatsApp } from '../../utils/whatsapp';

export default function BookingForm({ data, onClose, titleId }) {
  const [form, setForm] = useState({
    department: data.department ?? '',
    branch: data.branch ?? '',
    service: data.service ?? '',
    name: '',
    phone: '',
  });
  const isVerdi = form.department === 'verdi';
  const branches = locations.filter(location => location.departmentIds.includes(form.department));
  const choices = isVerdi ? meals : services.filter(service => service.departmentId === form.department);

  function update(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
  }

  function changeDepartment(event) {
    const department = event.target.value;
    setForm(previous => ({ ...previous, department, branch: '', service: '' }));
  }

  function submit(event) {
    event.preventDefault();
    openWhatsApp(bookingMessage({
      ...form,
      department: departmentById(form.department)?.name,
      offer: form.department === data.department ? data.offer : undefined,
      isVerdi,
    }));
  }

  return (
    <form className="booking" onSubmit={submit}>
      <button type="button" className="modalClose" onClick={onClose} aria-label="Close booking form">×</button>
      <small>YOUR MARTINI VISIT</small>
      <h2 id={titleId}>Let’s begin.</h2>
      <p>Share a few details and continue privately on WhatsApp.</p>
      <label>
        Department
        <select value={form.department} onChange={changeDepartment} required>
          <option value="">Select department</option>
          {departments.map(department => (
            <option key={department.id} value={department.id}>{department.name}</option>
          ))}
        </select>
      </label>
      {branches.length > 0 && (
        <label>
          Branch
          <select name="branch" value={form.branch} onChange={update}>
            <option value="">Any branch</option>
            {branches.map(branch => <option key={branch.id}>{branch.name}</option>)}
          </select>
        </label>
      )}
      <label>
        {isVerdi ? 'Meal' : 'Service'}
        <select name="service" value={form.service} onChange={update}>
          <option value="">Select one</option>
          {choices.map(choice => <option key={choice.id}>{choice.name}</option>)}
        </select>
      </label>
      <div className="formRow">
        <label>
          Name <em>optional</em>
          <input name="name" autoComplete="name" value={form.name} onChange={update} />
        </label>
        <label>
          Phone <em>optional</em>
          <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update} />
        </label>
      </div>
      <button className="btn" type="submit">CONTINUE TO WHATSAPP →</button>
    </form>
  );
}
