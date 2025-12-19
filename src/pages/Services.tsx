
import { Link } from 'react-router-dom';
import { ArrowRight, PieChart, Target, Zap, Globe, Briefcase, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Services = () => {
    const services = [
        {
            icon: <Briefcase className="w-12 h-12 text-gold-500" />,
            title: 'Бизнес-консалтинг',
            description: 'Комплексный анализ и оптимизация вашей бизнес-модели. Мы помогаем находить точки роста и устранять неэффективные процессы.',
            features: ['Аудит текущего состояния', 'Оптимизация оргструктуры', 'Управление рисками', 'Повышение операционной эффективности']
        },
        {
            icon: <Target className="w-12 h-12 text-gold-500" />,
            title: 'Стратегическое планирование',
            description: 'Разработка долгосрочных стратегий развития для устойчивого роста компании в меняющихся рыночных условиях.',
            features: ['Анализ рынка и конкурентов', 'Разработка миссии и видения', 'Постановка стратегических целей', 'Дорожная карта развития']
        },
        {
            icon: <Zap className="w-12 h-12 text-gold-500" />,
            title: 'Анализ и оптимизация процессов',
            description: 'Внедрение методологий бережливого производства и реинжиниринг бизнес-процессов для снижения издержек.',
            features: ['Картирование процессов', 'Выявление "узких мест"', 'Автоматизация рутины', 'Внедрение KPI']
        },
        {
            icon: <Globe className="w-12 h-12 text-gold-500" />,
            title: 'IT и цифровые решения',
            description: 'Помощь в выборе и внедрении современных IT-инструментов, ERP и CRM систем для цифровой трансформации.',
            features: ['IT-аудит', 'Подбор программного обеспечения', 'Внедрение CRM/ERP', 'Кибербезопасность']
        },
        {
            icon: <PieChart className="w-12 h-12 text-gold-500" />,
            title: 'Финансовый консалтинг',
            description: 'Управление финансовыми потоками, бюджетирование и инвестиционный анализ для максимизации прибыли.',
            features: ['Финансовое моделирование', 'Управленческий учет', 'Бюджетирование', 'Привлечение инвестиций']
        },
        {
            icon: <TrendingUp className="w-12 h-12 text-gold-500" />,
            title: 'Маркетинговая стратегия',
            description: 'Разработка позиционирования бренда и стратегий продвижения для увеличения доли рынка.',
            features: ['Маркетинговые исследования', 'Бренд-стратегия', 'Digital-маркетинг', 'Управление репутацией']
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Page Header */}
            <div className="bg-primary-900 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Наши Услуги</h1>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        Профессиональные решения для развития вашего бизнеса. Мы помогаем компаниям становиться лидерами в своих отраслях.
                    </p>
                </div>
            </div>

            {/* Services Grid */}
            <div className="container mx-auto px-4 py-16 -mt-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="bg-white p-8 rounded-sm shadow-md hover:shadow-xl transition-shadow duration-300 border-t-4 border-gold-500">
                            <div className="mb-6">{service.icon}</div>
                            <h3 className="text-2xl font-serif font-bold text-primary-900 mb-4">{service.title}</h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                {service.description}
                            </p>
                            <ul className="space-y-2 mb-8">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start text-sm text-gray-500">
                                        <span className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/contact" className="inline-flex items-center text-primary-700 font-medium hover:text-gold-600 transition-colors">
                                Узнать стоимость <ArrowRight size={16} className="ml-1" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div className="bg-white py-16 border-t border-gray-100">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-serif font-bold text-primary-900 mb-6">Не нашли то, что искали?</h2>
                    <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                        Мы готовы разработать индивидуальное решение под ваши конкретные задачи. Свяжитесь с нами для обсуждения вашего проекта.
                    </p>
                    <Link to="/contact">
                        <Button variant="primary">Обсудить проект</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};
