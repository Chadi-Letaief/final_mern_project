import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <header style={{ backgroundColor: '#1e3a8a', color: 'white', padding: '14px 20px' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Polytech Portal -- MERN S8</h1>
          <p style={{ fontSize: '0.8rem', color: '#93c5fd' }}>Authentification JWT avec Redux Toolkit</p>
        </div>
        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Accueil</NavLink>
          <NavLink to="/articles" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Articles</NavLink>
          <NavLink to="/nouveau" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>+ Publier</NavLink>
          {user ? (
            <button
              onClick={() => {
                dispatch(logout());
                navigate('/login');
              }}
              className="nav-link"
              style={{ background: 'transparent', border: '1px solid #93c5fd', cursor: 'pointer' }}
            >
              Deconnexion ({user.name})
            </button>
          ) : (
            <NavLink to="/login" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Connexion</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}