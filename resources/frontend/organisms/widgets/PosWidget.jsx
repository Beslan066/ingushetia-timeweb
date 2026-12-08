import { useEffect } from 'react';

export default function PosWidget() {
    useEffect(() => {
        const scriptUrl = 'https://gosuslugi.ru';
        let script = document.querySelector(`script[src="${scriptUrl}"]`);

        const initWidget = () => {
            if (window.Widget) {
                window.Widget('https://gosuslugi.ru', 217352);
            }
        };

        if (!script) {
            script = document.createElement('script');
            script.src = scriptUrl;
            script.async = true;
            script.onload = initWidget;
            document.body.appendChild(script);
        } else {
            initWidget();
        }
    }, []);

    return (
        <>
            <style>{`
                #js-show-iframe-wrapper {
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    cursor: pointer;
                }
                #js-show-iframe-wrapper .pos-banner-fluid * {
                    box-sizing: border-box;
                }
                /* Растягиваем карточку на всю ширину окна и увеличиваем высоту */
                #js-show-iframe-wrapper .bf-160 {
                    position: relative;
                    width: 100%;
                    min-height: 150px;
                    padding: 24px;
                    background: #f5f8fd;
                    border: 1px solid #0d4cd3;
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    transition: background 0.2s ease;
                }
                #js-show-iframe-wrapper .bf-160:hover {
                    background: #eaf1fc;
                }
                #js-show-iframe-wrapper .bf-160__content {
                    width: 100%;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }
                #js-show-iframe-wrapper .bf-160__logo-wrap {
                    display: flex;
                    align-items: center;
                }
                #js-show-iframe-wrapper .bf-160__logo {
                    width: 120px;
                    height: auto;
                }
                #js-show-iframe-wrapper .bf-160__description {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    width: 100%;
                }
                #js-show-iframe-wrapper .bf-160__text {
                    color: #0b40b3;
                    font-family: sans-serif;
                    font-weight: 700;
                    font-size: 20px;
                    line-height: 1.3;
                }
                #js-show-iframe-wrapper .bf-160__logo2 {
                    width: 56px;
                    height: 56px;
                }
            `}</style>

            <div id="js-show-iframe-wrapper">
                <div className="pos-banner-fluid bf-160">
                    <div className="bf-160__content">
                        <div className="bf-160__logo-wrap">
                            <img
                                className="bf-160__logo"
                                src="https://gosuslugi.ru"
                                alt="Госуслуги"
                            />
                        </div>
                        <div className="bf-160__description">
                            <div className="bf-160__text">
                                Есть вопрос? Написать через Госуслуги
                            </div>
                            <div>
                                <img
                                    className="bf-160__logo2"
                                    src="https://gosuslugi.ru"
                                    alt="Госуслуги"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
