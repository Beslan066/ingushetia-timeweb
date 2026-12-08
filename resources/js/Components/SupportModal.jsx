import { useState } from 'react';
import axios from 'axios';
import PosWidget from '#/organisms/widgets/PosWidget';

export default function SupportModal({ active, onClose }) {
    const [formData, setFormData] = useState({
        user_family: '',
        user_name: '',
        user_phone: '',
        user_email: '',
        user_message: '',
    });
    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;

        // Проверка на ввод только цифр для номера телефона
        if (name === 'user_phone') {
            const onlyNumbers = value.replace(/\D/g, ''); // Удаление всех символов, кроме цифр
            setFormData({
                ...formData,
                [name]: onlyNumbers,
            });
        } else {
            setFormData({
                ...formData,
                [name]: value,
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setSuccessMessage('');

        try {
            const response = await axios.post('/support', formData);
            setSuccessMessage(response.data.message);

            // Сброс формы после успешной отправки
            setFormData({
                user_family: '',
                user_name: '',
                user_phone: '',
                user_email: '',
                user_message: '',
            });

            // Закрытие модального окна через 3 секунды после успешной отправки
            setTimeout(() => {
                setSuccessMessage('');
                onClose();
            }, 3000);
        } catch (error) {
            if (error.response && error.response.status === 422) {
                setErrors(error.response.data.errors);
            } else {
                console.error('Ошибка отправки данных', error);
            }
        }
    };

    return (
        <div className={`overlay support-modal ${active ? 'active' : ''}`}>
            <div className="wrapper">
                <div className={'d-flex align-items-center justify-content-between support-modal-title'}>
                    <h3>Обращение в пресс-службу</h3>
                    <button onClick={onClose}>
                        <img src="/img/icons/Close.svg" alt=""/>
                    </button>
                </div>
                <p>Обратите внимание, что данное обращение будет рассмотренно в течение 2х суток</p>

                {successMessage && <p className="success-message">{successMessage}</p>}

                <form onSubmit={handleSubmit}>
                    {/* ... поля вашей формы ... */}
                    <button style={{ padding: '10px'}} type="submit">Отправить</button>
                </form>

                {/* Блок с виджетом Госуслуг */}
                <div style={{ marginTop: '20px' }}>
                    <PosWidget />
                </div>
            </div>
        </div>
    );
}
