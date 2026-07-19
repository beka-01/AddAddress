import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const AddDiscription = () => {
  const navigate = useNavigate();
  const { address, houseNum, square } = useParams();
  const [desc, setDesc] = useState("");

  const descInput = (event) => {
    setDesc(event.target.value);
  };
  const nextView = () => {
    const descr = `${desc}`;

    navigate(`/view_apart/${address}/${houseNum}/${square}/${descr}`);
  };
  return (
    <div className="main">
      <div className="pos">
        <p>Адресс: {address}</p>
        <p>Номер дома: {houseNum}</p>
        <p>Площадь: {square}</p>
        <p>
          <input
            onChange={descInput}
            type="text"
            value={desc}
            placeholder="Описание "
          />
        </p>
        <button onClick={nextView}>Добавить квартиру</button>
      </div>
    </div>
  );
};

export default AddDiscription;
