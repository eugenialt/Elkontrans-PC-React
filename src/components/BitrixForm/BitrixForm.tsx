import { useEffect, useRef } from "react";
import { bitrixFormContainer } from "../../shared/styles/b24.css";

declare global {
  interface Window {
    b24form?: {
      forms?: { open?: () => void; close?: () => void }[];
      ready?: (cb: () => void) => void;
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

    // Вставка скрипта из Bitrix
    const script = document.createElement("script");
    script.dataset.b24Form = "auto/9/epdg9u";
    script.dataset.skipMoving = "true";
    script.src =
      "https://cdn-ru.bitrix24.by/b32826998/crm/form/loader_9.js?" +
      ((Date.now() / 180000) | 0);
    script.async = true;

    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (!isVisible) {
      window.b24form?.forms?.[0]?.close?.();
      return;
    }

    const interval = setInterval(() => {
      const form = document.querySelector(".b24-form");
      if (form && formRef.current && !formRef.current.contains(form)) {
        formRef.current.appendChild(form);
      }

      if (window.b24form?.forms?.[0]) {
        window.b24form.forms[0].open?.();
        clearInterval(interval);
      }
    }, 300);

    const timeout = setTimeout(() => clearInterval(interval), 10000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
      window.b24form?.forms?.[0]?.close?.();
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return <div ref={formRef} className={bitrixFormContainer} />;
};
