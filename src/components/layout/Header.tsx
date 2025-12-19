import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from '../ui/Button';

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const navItems = [
        { name: 'Главная', path: '/' },
        { name: 'Услуги', path: '/services' },
        { name: 'Решения', path: '/solutions' },
        { name: 'О Компании', path: '/about' },
        { name: 'Контакты', path: '/contact' },
    ];

    const isActive = (path: string) => location.pathname === path;

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            {/* Top Bar */}
            <div className="bg-primary-900 text-gray-300 py-2 text-sm hidden md:block">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2">
                            <Phone size={14} className="text-gold-500" />
                            <span>+7 702 986 8150</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Mail size={14} className="text-gold-500" />
                            <span>info@business-stat.kz</span>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link to="/contact" className="hover:text-white transition-colors">Заказать звонок</Link>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center">
                        <span className="font-serif text-2xl font-bold text-primary-900 tracking-wide">
                            BUSINESS<span className="text-gold-500">.</span>PARTNER
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`text-sm font-medium transition-colors duration-200 uppercase tracking-wider ${isActive(item.path)
                                    ? 'text-gold-600'
                                    : 'text-primary-800 hover:text-gold-600'
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link to="/contact">
                            <Button variant="primary" size="sm">
                                Консультация
                            </Button>
                        </Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden text-primary-900"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
                    <div className="flex flex-col px-4 py-4 space-y-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`text-base font-medium py-2 border-b border-gray-50 ${isActive(item.path)
                                    ? 'text-gold-600'
                                    : 'text-primary-800'
                                    }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                            <Button variant="primary" className="w-full mt-4">
                                Получить консультацию
                            </Button>
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
};
