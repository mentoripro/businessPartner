

export const Cases = () => {
    const cases = [
        {
            title: "Оптимизация логистики для ритейл-сети",
            industry: "Ритейл",
            problem: "Высокие издержки на транспортировку и частые срывы поставок.",
            solution: "Внедрение автоматизированной системы управления транспортом (TMS) и пересмотр маршрутов.",
            result: "Снижение транспортных расходов на 25%, повышение точности поставок до 99%."
        },
        {
            title: "Цифровая трансформация банка",
            industry: "Финансы",
            problem: "Устаревшие системы обслуживания клиентов, низкая скорость обработки заявок.",
            solution: "Разработка мобильного приложения и внедрение CRM-системы нового поколения.",
            result: "Рост онлайн-продаж на 40%, сокращение времени обслуживания в 3 раза."
        },
        {
            title: "Стратегия выхода на рынок Азии",
            industry: "Производство",
            problem: "Необходимость расширения рынков сбыта для производителя оборудования.",
            solution: "Маркетинговое исследование, поиск партнеров и адаптация продуктовой линейки.",
            result: "Заключены контракты с 5 дистрибьюторами, рост экспорта на 150% за год."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="bg-primary-900 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Наши Кейсы</h1>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        Реальные примеры того, как мы помогаем бизнесу расти.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cases.map((item, index) => (
                        <div key={index} className="bg-white p-8 rounded-sm shadow-md border-t-4 border-primary-900 flex flex-col">
                            <div className="text-sm font-bold text-gold-500 uppercase tracking-wider mb-2">{item.industry}</div>
                            <h3 className="text-xl font-serif font-bold text-primary-900 mb-6">{item.title}</h3>

                            <div className="space-y-4 mb-6 flex-grow">
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm">Проблема:</h4>
                                    <p className="text-gray-600 text-sm">{item.problem}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm">Решение:</h4>
                                    <p className="text-gray-600 text-sm">{item.solution}</p>
                                </div>
                            </div>

                            <div className="bg-primary-50 p-4 -mx-8 -mb-8 mt-auto border-t border-primary-100">
                                <h4 className="font-bold text-primary-900 text-sm mb-1">Результат:</h4>
                                <p className="text-primary-800 font-medium">{item.result}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
