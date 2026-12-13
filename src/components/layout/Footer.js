import { Link } from 'react-router-dom';
import { departments } from '../../data/departments';
import { pathForDepartment } from '../../utils/paths';

export default function Footer() {
  return (
    <footer>
      <div className="foot">
        <Link className="logo" to="/">MARTINI<span>BY NABIL MARTINI</span></Link>
        <div>
          <b>DEPARTMENTS</b>
          {departments.map(department => (
            <Link to={pathForDepartment(department)} key={department.id}>{department.shortName}</Link>
          ))}
        </div>
        <div>
          <b>EXPLORE</b>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/offers">Offers</Link>
          <Link to="/results">Results</Link>
        </div>
        <div>
          <b>VISIT</b>
          <Link to="/team">Our Team</Link>
          <Link to="/locations">Locations</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="news">
          <b>THE MARTINI JOURNAL</b>
          <p>Notes on beauty, wellbeing and the art of living well.</p>
          <label>
            <input placeholder="Your email address" aria-label="Your email address" />
            <button type="button" aria-label="Submit email address">→</button>
          </label>
        </div>
      </div>
      <div className="legal">
        © 2026 MARTINI. ALL RIGHTS RESERVED.<span>PRIVACY · TERMS</span>
      </div>
    </footer>
  );
}
