import { useOutletContext } from "react-router";
import {contextType} from '../App';
import Stik from '../interfaces/Stik';
import { useState } from "react";

const initialState = {
  id:'',
  ime:'',
  priimek:'',
  tel_st:''
};

function DodajStik(){
  const {dodajStik} = useOutletContext<contextType>();
  const [stik, setStik] = useState<Stik>(initialState);

  const handleSubmit = (e:React.FormEvent) => {
    e.preventDefault();
    const novStik : Stik = {
      ...stik,
      id: String(Date.now())
    };
    dodajStik(novStik);
    setStik(initialState);
  };

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

  setStik(prevState => {
    const nextState = {
      ...prevState,
      [name]: value
    };

    return nextState;
  });
  };
  return(
    <>
      <h1>Dodaj stik</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="ime">Ime:</label>
        <input type="text" name="ime" value={stik.ime} onChange={handleChange}/><br/>

        <label htmlFor="priimek">Priimek:</label>
        <input type="text" name="priimek" value={stik.priimek} onChange={handleChange}/><br/>

        <label htmlFor="tel_st">Telefonska številka:</label>
        <input type="text" name="tel_st" value={stik.tel_st} onChange={handleChange}/><br/>

        <button type="submit">Dodaj</button>
      </form>
    </>
  );
};

export default DodajStik;