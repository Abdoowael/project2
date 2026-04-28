import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Header = () => {
    const { user, logout } = useContext(AuthContext);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = (e) => {
        e.preventDefault();
        logout();
        navigate('/');
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header>
            <nav>
                <div className="logo">
                    <Link to="/">
                        <img src="/logo.jpeg" alt="Penalty Logo" />
                    </Link>
                </div>

                <div className={`menu-toggle ${isMenuOpen ? 'is-active' : ''}`} onClick={toggleMenu}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>

                <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                    <li><Link to="/" onClick={() => setIsMenuOpen(false)}>الرئيسية</Link></li>
                    <li><Link to="/players" onClick={() => setIsMenuOpen(false)}>اللاعبين</Link></li>
                    {user && user.role === 'admin' && (
                        <li><Link to="/register-opportunity" onClick={() => setIsMenuOpen(false)}>إضافة لاعب</Link></li>
                    )}
                    <li><Link to="/about" onClick={() => setIsMenuOpen(false)}>من نحن</Link></li>
                    {user ? (
                        <li className="nav-auth">
                            <span>أهلا {user.fullName} ({user.role === 'admin' ? 'مسؤول' : 'لاعب'})</span>
                            <a href="#" className="nav-logout-btn" onClick={handleLogout}>تسجيل خروج</a>
                        </li>
                    ) : (
                        <li><Link to="/" className="login-btn" onClick={() => setIsMenuOpen(false)}>دخول</Link></li>
                    )}
                </ul>
            </nav>
        </header>
    );
};

export default Header;
