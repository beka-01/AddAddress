import React from "react";
import { useParams } from "react-router-dom";

const ViewApart = () => {
  const { address, houseNum, square, descr } = useParams();

  return (
    <div>
      <p>Адресс: {address}</p>
      <p>Номер дома: {houseNum}</p>
      <p>Площадь: {square}</p>
      <p>Описание: {descr}</p>
    </div>
  );
};

export default ViewApart;
