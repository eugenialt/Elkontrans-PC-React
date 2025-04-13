import { useEffect, useRef } from "react";
import { map } from "../../shared/styles/contactsSection.css";

export const Yandex = () => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3A2377bed531bb8f84be37744a659e3b17e4a127c7f2e67fda90408b0c02f6c743&width=100%25&height=100%25&lang=ru_RU&scroll=true";
    script.async = true;
    if (mapRef.current) {
      mapRef.current.innerHTML = "";
      mapRef.current.appendChild(script);
    }
  }, []);

  return <div ref={mapRef} className={map} />;
};
