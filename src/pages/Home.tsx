
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart, Users, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Home = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative bg-primary-900 text-white overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20">
                    <img
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80"
                        alt="Office background"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
                            Бизнес-решения для <span className="text-gold-500">роста</span> вашего проекта
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
                            Мы предоставляем комплексный консалтинг, стратегическое планирование и аналитику для вывода вашего бизнеса на новый уровень эффективности.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/contact">
                                <Button variant="gold" size="lg">
                                    Получить консультацию
                                </Button>
                            </Link>
                            <Link to="/services">
                                <Button variant="outline" size="lg">
                                    Наши услуги
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-primary-800 py-12 text-white border-b border-primary-700">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-serif font-bold text-gold-500 mb-2">15+</div>
                            <div className="text-sm text-gray-400 uppercase tracking-wider">Лет опыта</div>
                        </div>
                        <div>
                            <div className="text-4xl font-serif font-bold text-gold-500 mb-2">500+</div>
                            <div className="text-sm text-gray-400 uppercase tracking-wider">Проектов</div>
                        </div>
                        <div>
                            <div className="text-4xl font-serif font-bold text-gold-500 mb-2">50+</div>
                            <div className="text-sm text-gray-400 uppercase tracking-wider">Экспертов</div>
                        </div>
                        <div>
                            <div className="text-4xl font-serif font-bold text-gold-500 mb-2">98%</div>
                            <div className="text-sm text-gray-400 uppercase tracking-wider">Довольных клиентов</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Advantages Section */}
            <section className="section-padding pt-24 pb-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-900 mb-4">Почему выбирают нас</h2>
                        <div className="h-1 w-20 bg-gold-500 mx-auto mb-6"></div>
                        <p className="text-gray-600 leading-relaxed">
                            Мы сочетаем классические методы управления с современными аналитическими инструментами для достижения измеримых результатов.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-sm bg-gray-50">
                            <div className="w-14 h-14 bg-primary-100 flex items-center justify-center rounded-sm mb-6 text-primary-900">
                                <BarChart size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-primary-900 mb-3">Глубокая аналитика</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Принимаем решения только на основе фактов и данных. Детальный аудит ваших процессов и показателей.
                            </p>
                        </div>
                        <div className="p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-sm bg-gray-50">
                            <div className="w-14 h-14 bg-primary-100 flex items-center justify-center rounded-sm mb-6 text-primary-900">
                                <Users size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-primary-900 mb-3">Опыт и экспертиза</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Наша команда состоит из профессионалов с опытом работы в ведущих международных компаниях.
                            </p>
                        </div>
                        <div className="p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-sm bg-gray-50">
                            <div className="w-14 h-14 bg-primary-100 flex items-center justify-center rounded-sm mb-6 text-primary-900">
                                <CheckCircle size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-primary-900 mb-3">Индивидуальные решения</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Не используем шаблоны. Разрабатываем стратегию, подходящую именно вашему бизнесу.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Preview */}
            <section className="section-padding pt-24 pb-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-900 mb-4">Наши компетенции</h2>
                            <div className="h-1 w-20 bg-gold-500 mb-4"></div>
                            <p className="text-gray-600">Комплексный подход к решению бизнес-задач любого масштаба.</p>
                        </div>
                        <Link to="/services" className="hidden md:block">
                            <Button variant="secondary" className="group">
                                Все услуги <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-200 bg-white">
                        {[
                            { title: 'Бизнес-консалтинг', desc: 'Оптимизация структуры управления и повышение эффективности.' },
                            { title: 'Стратегическое планирование', desc: 'Разработка долгосрочных планов развития и выхода на новые рынки.' },
                            { title: 'Анализ процессов', desc: 'Выявление узких мест и внедрение бережливого производства.' },
                            { title: 'Цифровая трансформация', desc: 'Внедрение современных IT-решений для автоматизации бизнеса.' },
                        ].map((service, idx) => (
                            <div key={idx} className="p-10 border-b md:border-b-0 md:odd:border-r border-gray-200 hover:bg-gray-50 transition-colors">
                                <h3 className="text-xl font-bold text-primary-900 mb-3">{service.title}</h3>
                                <p className="text-gray-600 mb-6 leading-relaxed">{service.desc}</p>
                                <Link to="/services" className="text-gold-600 font-medium hover:text-gold-700 inline-flex items-center">
                                    Подробнее <ArrowRight size={16} className="ml-1" />
                                </Link>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 text-center md:hidden">
                        <Link to="/services">
                            <Button variant="secondary" className="w-full">
                                Все услуги
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Corporate Image Section */}
            <section className="relative py-24 bg-primary-900">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80"
                        alt="Meeting"
                        className="w-full h-full object-cover opacity-10"
                    />
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">Готовы обсудить ваш проект?</h2>
                    <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
                        Свяжитесь с нами для проведения бесплатной первичной диагностики вашего бизнеса.
                    </p>
                    <Link to="/contact">
                        <Button variant="gold" size="lg">
                            Связаться с нами
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
};
