
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Linkedin, Facebook, Twitter } from 'lucide-react';

export const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary-900 text-gray-300">
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Company Info */}
                    <div>
                        <h3 className="font-serif text-2xl font-bold text-white mb-6">
                            BUSINESS<span className="text-gold-500">.</span>PARTNER
                        </h3>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Комплексные бизнес-решения для вашего роста. Мы помогаем компаниям достигать новых высот через экспертный консалтинг и стратегическое планирование.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-serif font-bold text-white mb-6">Навигация</h4>
                        <ul className="space-y-3">
                            <li><Link to="/" className="hover:text-gold-500 transition-colors">Главная</Link></li>
                            <li><Link to="/about" className="hover:text-gold-500 transition-colors">О Компании</Link></li>
                            <li><Link to="/services" className="hover:text-gold-500 transition-colors">Услуги</Link></li>
                            <li><Link to="/solutions" className="hover:text-gold-500 transition-colors">Решения</Link></li>
                            <li><Link to="/pricing" className="hover:text-gold-500 transition-colors">Цены</Link></li>
                            <li><Link to="/contact" className="hover:text-gold-500 transition-colors">Контакты</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-serif font-bold text-white mb-6">Услуги</h4>
                        <ul className="space-y-3">
                            <li><Link to="/services" className="hover:text-gold-500 transition-colors">Стратегический консалтинг</Link></li>
                            <li><Link to="/services" className="hover:text-gold-500 transition-colors">Финансовый аудит</Link></li>
                            <li><Link to="/services" className="hover:text-gold-500 transition-colors">Оптимизация процессов</Link></li>
                            <li><Link to="/services" className="hover:text-gold-500 transition-colors">IT Трансформация</Link></li>
                            <li><Link to="/services" className="hover:text-gold-500 transition-colors">HR Решения</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-serif font-bold text-white mb-6">Контакты</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3">
                                <MapPin size={20} className="text-gold-500 mt-1 flex-shrink-0" />
                                <span>г. Алматы, ул.Кунаева 19</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={20} className="text-gold-500 flex-shrink-0" />
                                <span>+7 702 986 8150</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={20} className="text-gold-500 flex-shrink-0" />
                                <span>info@business-stat.kz</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {currentYear} Business Partner. Все права защищены.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="/privacy" className="hover:text-white transition-colors">Политика конфиденциальности</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Условия использования</Link>
                        <span className="text-gray-500">Разработчик: <a href="https://aibek-32f39.web.app/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Aibek.dev</a></span>
                    </div>
                </div>
            </div>
        </footer>
    );
};
