
import { Button } from '../components/ui/Button';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Pricing = () => {
    const plans = [
        {
            name: 'Базовый',
            price: '50 000 ₽',
            period: '/ проект',
            description: 'Идеально для малого бизнеса и стартапов.',
            features: ['Аудит текущих процессов', 'Базовая стратегия развития', 'консультация 2 часа', 'Отчет с рекомендациями'],
            highlight: false
        },
        {
            name: 'Стандарт',
            price: '150 000 ₽',
            period: '/ проект',
            description: 'Для растущих компаний, требующих глубокого анализа.',
            features: ['Глубокий аудит и аналитика', 'Разработанная стратегия на 1 год', 'Сопровождение внедрения (1 мес)', 'Еженедельные встречи', 'Доступ к базе знаний'],
            highlight: true
        },
        {
            name: 'Премиум',
            price: 'Индивидуально',
            period: '',
            description: 'Комплексное решение для крупных корпораций.',
            features: ['Полная трансформация бизнеса', 'Личный менеджер 24/7', 'Стратегия на 3-5 лет', 'Внедрение IT-систем под ключ', 'Обучение персонала'],
            highlight: false
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen pt-20 pb-20">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl font-serif font-bold text-primary-900 mb-6">Стоимость услуг</h1>
                    <p className="text-gray-600">
                        Прозрачное ценообразование без скрытых платежей. Выберите пакет, который подходит именно вам.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <div key={index} className={`relative rounded-sm p-8 bg-white border ${plan.highlight ? 'border-gold-500 shadow-xl scale-105 z-10' : 'border-gray-200 shadow-sm'} flex flex-col`}>
                            {plan.highlight && (
                                <div className="absolute top-0 right-0 bg-gold-500 text-white text-xs font-bold px-3 py-1 uppercase tracking-wide">
                                    Популярный выбор
                                </div>
                            )}
                            <h3 className="text-xl font-bold text-primary-900 mb-2">{plan.name}</h3>
                            <div className="flex items-baseline mb-4">
                                <span className="text-3xl font-serif font-bold text-primary-900">{plan.price}</span>
                                <span className="text-gray-500 ml-2 text-sm">{plan.period}</span>
                            </div>
                            <p className="text-gray-600 mb-8 text-sm">{plan.description}</p>

                            <ul className="space-y-4 mb-8 flex-grow">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start text-sm text-gray-600">
                                        <Check size={16} className="text-gold-500 mr-2 mt-0.5 flex-shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Link to="/contact" className="w-full">
                                <Button variant={plan.highlight ? 'primary' : 'secondary'} className="w-full">
                                    Выбрать план
                                </Button>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
