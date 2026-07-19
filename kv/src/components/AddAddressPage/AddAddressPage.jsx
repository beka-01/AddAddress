import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddAddressPage = () => {
  const [data, setData] = useState({
    address: "",
    house_num: "",
    square: "",
  });
  const navigate = useNavigate();
  const nextDiscription = () => {
    const address = `${data.address}  `;
    const houseNum = `${data.house_num}`;
    const square = `${data.square}`;
    navigate(`/add_description_apart/${address}/${houseNum}/${square}`);
    
  };
  const OnChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="main" >
        <div className="pos">
            <p>Добавление адреса</p>
      <p>
        <input
          onChange={OnChange}
          name="address"
          value={data.address}
          type="text"
          placeholder="Адрес"
        />
      </p>
      <p>
        <input
          onChange={OnChange}
          name="house_num"
          value={data.house_num}
          type="number"
          placeholder="Номер дома"
        />
      </p>
      <p>
        <input
          onChange={OnChange}
          name="square"
          value={data.square}
          type="number"
          placeholder="Площадь кв(м²)"
        />
      </p>
      <button onClick={nextDiscription}>Далее</button>
        </div>
    </div>
  );
};

export default AddAddressPage;
