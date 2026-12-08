import React from "react";
import "./contacts-content.css";
import Button from "#/atoms/buttons/button.jsx";
import PosWidget from "#/organisms/widgets/PosWidget";

export default function ContactsContent({ onClose }) {
  return (
    <div className="contacts-content">
      <div className="contacts__body-wrapper">
        <div className="contacts-modal__body">
          <div className="contacts__header">
            <h2 className="contacts__title">Обращение в пресс-службу</h2>
            <div className="contacts__description">
              Вы можете направить официальное обращение через платформу обратной связи Госуслуг
            </div>
          </div>

          <div className="contacts__content">
            <PosWidget />

            <div className="actions" style={{ marginTop: "20px" }}>
              <Button
                type="button"
                severity="secondary"
                handleClick={() => onClose()}
              >
                Закрыть
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
