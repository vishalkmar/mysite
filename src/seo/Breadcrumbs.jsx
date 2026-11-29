import { Link, useLocation } from 'react-router-dom';
import { findRoute } from './routes.js';
import './breadcrumbs.css';

/* Visible breadcrumb trail (Home / Page) that mirrors the BreadcrumbList schema. */
export default function Breadcrumbs({ className = '' }) {
  const route = findRoute(useLocation().pathname);
  if (!route || route.path === '/') return null;
  return (
    <nav className={`nx-crumbs ${className}`} aria-label="Breadcrumb">
      <ol>
        <li><Link to="/">Home</Link></li>
        <li aria-current="page">{route.name}</li>
      </ol>
    </nav>
  );
}
