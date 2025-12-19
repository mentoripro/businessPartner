import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        company: '',
        message: '',
        policy: false
    });

    const [errors, setErrors] = useState({
        name: '',
        phone: '',
        policy: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const validate = () => {
        const newErrors = {
            name: '',
            phone: '',
            policy: ''
        };
        let isValid = true;

        if (!formData.name.trim()) {
            newErrors.name = 'Пожалуйста, введите ваше имя';
            isValid = false;
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Пожалуйста, введите ваш телефон';
            isValid = false;
        }

        if (!formData.policy) {
            newErrors.policy = 'Необходимо согласие на обработку данных';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (validate()) {
            setIsSubmitted(true);
            // Reset form
            setFormData({
                name: '',
                phone: '',
                company: '',
                message: '',
                policy: false
            });
            setErrors({ name: '', phone: '', policy: '' });

            // Hide success message after 5 seconds
            setTimeout(() => setIsSubmitted(false), 5000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
        // Clear error when user starts typing
        if (id in errors) {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { checked } = e.target;
        setFormData(prev => ({ ...prev, policy: checked }));
        if (checked) {
            setErrors(prev => ({ ...prev, policy: '' }));
        }
    };

    return (
        <div className="bg-white min-h-screen">
            <div className="bg-primary-900 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Контакты</h1>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        Мы всегда открыты к диалогу. Свяжитесь с нами любым удобным способом.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-primary-900 mb-8">Наши координаты</h2>

                        <div className="space-y-8">
                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center text-primary-900 flex-shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-primary-900 mb-1">Адрес офиса</h3>
                                    <p className="text-gray-600">
                                        г. Алматы, ул.Кунаева 19
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center text-primary-900 flex-shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-primary-900 mb-1">Телефоны</h3>
                                    <p className="text-gray-600">+7 702 986 8150</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center text-primary-900 flex-shrink-0">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-primary-900 mb-1">Email</h3>
                                    <p className="text-gray-600">info@business-stat.kz</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center text-primary-900 flex-shrink-0">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-primary-900 mb-1">Режим работы</h3>
                                    <p className="text-gray-600">Пн-Пт: 9:00 - 18:00</p>
                                    <p className="text-gray-600">Сб-Вс: Выходной</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-gray-50 p-8 md:p-10 rounded-sm border border-gray-100 shadow-sm relative">
                        {isSubmitted ? (
                            <div className="absolute inset-0 bg-white bg-opacity-95 flex flex-col items-center justify-center p-8 text-center z-10 rounded-sm">
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                                    <CheckCircle size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-primary-900 mb-2">Спасибо за заявку!</h3>
                                <p className="text-gray-600">
                                    Мы получили ваше сообщение и свяжемся с вами в ближайшее время.
                                </p>
                                <Button
                                    className="mt-8"
                                    variant="primary"
                                    onClick={() => setIsSubmitted(false)}
                                >
                                    Отправить еще
                                </Button>
                            </div>
                        ) : null}

                        <h2 className="text-2xl font-serif font-bold text-primary-900 mb-6">Оставить заявку</h2>
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Имя *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-3 border rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                                        placeholder="Иван Иванов"
                                    />
                                    {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Телефон *</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className={`w-full px-4 py-3 border rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                                        placeholder="+7 702 986 8150"
                                    />
                                    {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                                </div>
                            </div>

                            <div>
                                <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">Компания</label>
                                <input
                                    type="text"
                                    id="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow"
                                    placeholder="Название вашей компании"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Сообщение</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow"
                                    placeholder="Опишите вашу задачу..."
                                ></textarea>
                            </div>

                            <div>
                                <div className="flex items-start">
                                    <input
                                        id="policy"
                                        type="checkbox"
                                        checked={formData.policy}
                                        onChange={handleCheckboxChange}
                                        className={`mt-1 h-4 w-4 text-primary-600 rounded focus:ring-primary-500 ${errors.policy ? 'border-red-500' : 'border-gray-300'}`}
                                    />
                                    <label htmlFor="policy" className="ml-2 block text-sm text-gray-500">
                                        Я согласен на обработку персональных данных в соответствии с <a href="#" className="text-primary-600 hover:text-primary-800 underline">политикой конфиденциальности</a>.
                                    </label>
                                </div>
                                {errors.policy && <p className="mt-1 text-sm text-red-500">{errors.policy}</p>}
                            </div>

                            <Button type="submit" variant="primary" className="w-full">
                                Отправить запрос
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};
