

export const About = () => {
    return (
        <div className="bg-white min-h-screen">
            <div className="bg-primary-900 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">О Компании</h1>
                </div>
            </div>
            <div className="container mx-auto px-4 py-16">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-serif font-bold text-primary-900 mb-6">Наша Миссия</h2>
                    <p className="text-lg text-gray-600 mb-12 leading-relaxed">
                        Мы существуем, чтобы помогать компаниям раскрывать их полный потенциал. Наша цель — предоставлять экспертную поддержку и инструменты для принятия верных стратегических решений, способствующих устойчивому росту и развитию бизнеса наших клиентов.
                    </p>

                    <h2 className="text-3xl font-serif font-bold text-primary-900 mb-6">Наши Ценности</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-gray-50 p-8 border-l-4 border-gold-500">
                            <h3 className="text-xl font-bold text-primary-900 mb-3">Профессионализм</h3>
                            <p className="text-gray-600">Мы придерживаемся высочайших стандартов качества во всем, что делаем.</p>
                        </div>
                        <div className="bg-gray-50 p-8 border-l-4 border-gold-500">
                            <h3 className="text-xl font-bold text-primary-900 mb-3">Ответственность</h3>
                            <p className="text-gray-600">Мы несем ответственность за результаты наших рекомендаций и дорожим доверием клиентов.</p>
                        </div>
                        <div className="bg-gray-50 p-8 border-l-4 border-gold-500">
                            <h3 className="text-xl font-bold text-primary-900 mb-3">Инновации</h3>
                            <p className="text-gray-600">Постоянно ищем новые походы и технологии для улучшения наших решений.</p>
                        </div>
                        <div className="bg-gray-50 p-8 border-l-4 border-gold-500">
                            <h3 className="text-xl font-bold text-primary-900 mb-3">Партнерство</h3>
                            <p className="text-gray-600">Строим долгосрочные отношения, основанные на взаимном уважении.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
