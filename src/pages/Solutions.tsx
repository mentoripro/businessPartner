
import { ShoppingCart, Factory, Landmark, Cpu } from 'lucide-react';

import { Link } from 'react-router-dom';

export const Solutions = () => {
    const industries = [
        {
            icon: <ShoppingCart className="w-10 h-10 text-white" />,
            title: 'Ритейл и E-commerce',
            description: 'Оптимизация цепочек поставок, управление ассортиментом и повышение конверсии продаж.',
            solutions: ['Категорийный менеджмент', 'Омниканальная стратегия', 'Loyalty программы']
        },
        {
            icon: <Factory className="w-10 h-10 text-white" />,
            title: 'Производство',
            description: 'Внедрение бережливого производства (Lean), снижение издержек и автоматизация линий.',
            solutions: ['Lean Manufacturing', 'Управление запасами', 'IoT на производстве']
        },
        {
            icon: <Landmark className="w-10 h-10 text-white" />,
            title: 'Финансовый сектор',
            description: 'Цифровизация банковских услуг, риск-менеджмент и комплаенс стратегии.',
            solutions: ['Финтех решения', 'Управление рисками', 'Аудит безопасности']
        },
        {
            icon: <Cpu className="w-10 h-10 text-white" />,
            title: 'IT и Телеком',
            description: 'Масштабирование разработки, Agile-трансформация и выход на международные рынки.',
            solutions: ['Agile коучинг', 'DevOps практики', 'Product Management']
        }
    ];

    return (
        <div className="bg-white min-h-screen">
            <div className="bg-primary-900 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Отраслевые Решения</h1>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        Мы обладаем глубокой экспертизой в ключевых отраслях экономики.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {industries.map((ind, index) => (
                        <div key={index} className="flex flex-col border border-gray-200 rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-all">
                            <div className="bg-primary-800 p-8 flex items-center space-x-6">
                                <div className="bg-gold-500 p-3 rounded-sm flex-shrink-0">
                                    {ind.icon}
                                </div>
                                <h3 className="text-2xl font-serif font-bold text-white">{ind.title}</h3>
                            </div>
                            <div className="p-8 bg-white flex-grow flex flex-col">
                                <p className="text-gray-600 mb-6 text-lg leading-relaxed">{ind.description}</p>
                                <div className="mt-auto">
                                    <h4 className="font-bold text-primary-900 mb-3 uppercase text-sm tracking-wide">Ключевые решения:</h4>
                                    <ul className="space-y-2">
                                        {ind.solutions.map((sol, idx) => (
                                            <li key={idx} className="flex items-center text-gray-600">
                                                <span className="w-2 h-2 bg-gold-500 mr-3"></span>
                                                {sol}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-8 border-t border-gray-100 pt-6">
                                        <Link to="/contact" className="text-primary-700 font-medium hover:text-gold-600 transition-colors">
                                            Обсудить задачу &rarr;
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
