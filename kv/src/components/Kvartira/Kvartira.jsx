import React from "react";
import { useNavigate } from "react-router-dom";

const Kvartira = () => {
  const navigate = useNavigate();
  const nextAdres = () => {
    navigate("/add_apart_address");
  };
  return (
    <div>
      <button onClick={nextAdres}>Добавить квартиру</button>
      <div>
        <p>О нас</p>
        <p>
          Мы — агентство недвижимости, которое помогает найти идеальную
          квартиру. Наша миссия — сделать процесс поиска жилья простым и
          комфортным.
        </p>
      </div>
    </div>
  );
};

export default Kvartira;
