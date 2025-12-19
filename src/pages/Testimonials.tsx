
import { Quote } from 'lucide-react';

export const Testimonials = () => {
    const reviews = [
        {
            text: "Сотрудничество с Business Partner стало поворотным моментом для нашей компании. Глубокий анализ и смелые стратегические решения помогли нам удвоить выручку всего за год.",
            author: "Александр Смирнов",
            position: "CEO, TechLogistics"
        },
        {
            text: "Профессионализм высшего уровня. Команда не просто дает советы, а реально погружается в процессы и доводит дело до результата. Рекомендую всем, кто ищет надежного партнера.",
            author: "Елена Кузнецова",
            position: "Финансовый директор, RetailGroup"
        },
        {
            text: "Мы обратились за помощью в оптимизации производства. Результаты превзошли ожидания: сократили брак на 30% и увеличили производительность цеха.",
            author: "Дмитрий Волков",
            position: "Генеральный директор, Завод 'Металлист'"
        },
        {
            text: "Очень импонирует системный подход к решению задач. Никакой воды, только конкретные цифры и работающие инструменты.",
            author: "Мария Соколова",
            position: "Владелец сети ресторанов"
        }
    ];

    return (
        <div className="bg-white min-h-screen">
            <div className="bg-primary-900 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Отзывы Клиентов</h1>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        Доверие клиентов — наш главный капитал.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-gray-50 p-10 rounded-sm relative">
                            <Quote size={48} className="text-gold-200 absolute top-6 left-6" />
                            <div className="relative z-10">
                                <p className="text-gray-700 text-lg leading-relaxed italic mb-8">
                                    "{review.text}"
                                </p>
                                <div className="flex items-center">
                                    <div className="w-12 h-12 bg-primary-200 rounded-full flex items-center justify-center text-primary-800 font-bold text-xl mr-4">
                                        {review.author[0]}
                                    </div>
                                    <div>
                                        <div className="font-bold text-primary-900">{review.author}</div>
                                        <div className="text-gray-500 text-sm">{review.position}</div>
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
