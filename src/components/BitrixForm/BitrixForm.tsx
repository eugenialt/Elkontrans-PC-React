import { useEffect, useRef } from "react";
import { bitrixFormContainer } from "../../shared/styles/b24.css";

declare global {
  interface Window {
    b24form?: {
      forms?: { open?: () => void; close?: () => void }[];
    };
  }
}

interface BitrixFormProps {
  isVisible: boolean;
}

export const BitrixForm = ({ isVisible }: BitrixFormProps) => {
  const formRef = useRef<HTMLDivElement | null>(null);
  const scriptAdded = useRef(false);

  useEffect(() => {
    if (scriptAdded.current) return;
    scriptAdded.current = true;

    const script = document.createElement("script");
    script.dataset.b24Form = "auto/9/epdg9u";
    script.dataset.skipMoving = "true";
    script.src =
      "https://cdn-ru.bitrix24.by/b32826998/crm/form/loader_9.js?" +
      ((Date.now() / 180000) | 0);
    script.async = true;

    script.onload = () => {
      console.log("Bitrix форма загружена");

      const tryAttach = () => {
        const form = document.querySelector(".b24-form");
        if (form && formRef.current && !formRef.current.contains(form)) {
          formRef.current.appendChild(form);
          console.log("✅ Bitrix форма добавлена в DOM");
        }

        if (isVisible && window.b24form?.forms?.[0]) {
          window.b24form.forms[0].open?.();
        }
      };

      const interval = setInterval(() => {
        tryAttach();

        if (window.b24form?.forms?.[0]) {
          clearInterval(interval);
        }
      }, 300);

      setTimeout(() => clearInterval(interval), 10000);
    };

    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (!isVisible) {
      console.log("❌ Закрываю форму");
      window.b24form?.forms?.[0]?.close?.();
    } else {
      if (window.b24form?.forms?.[0]) {
        console.log("✅ Открываю форму");
        window.b24form.forms[0].open?.();
      }
    }
  }, [isVisible]);

  if (!isVisible) return null;

  return <div ref={formRef} className={bitrixFormContainer} />;
};
