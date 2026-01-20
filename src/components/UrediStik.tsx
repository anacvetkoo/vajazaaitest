import { useParams } from "react-router";
import { useOutletContext } from "react-router";
import { contextType } from "../App";
import { useState } from "react";
import Stik from '../interfaces/Stik';

function UrediStik(){
  
  const {stiki, urediStik} = useOutletContext<contextType>();
  const {idStika} = useParams();

  if (stiki.length === 0) {
    return <p>Nalaganje...</p>
  }
  const stik = stiki.find(s => s.id === idStika)
  console.log(stik);
  if(stik === undefined){
    return <p>Stik ne obstaja</p>
  }

  const [urejenStik, setUrejenStik] = useState<Stik>(stik);

  const handleSubmit = (e:React.FormEvent) => {
    e.preventDefault();
   urediStik(urejenStik);
  };

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

  setUrejenStik(prevState => {
    const nextState = {
      ...prevState,
      [name]: value
    };
    return nextState;
  });
  };

  return(
    <>
      <h1>Uredi stik</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="ime">Ime:</label>
        <input type="text" name="ime" value={urejenStik.ime} onChange={handleChange}/><br/>

        <label htmlFor="priimek">Priimek:</label>
        <input type="text" name="priimek" value={urejenStik.priimek} onChange={handleChange}/><br/>

        <label htmlFor="tel_st">Telefonska številka:</label>
        <input type="text" name="tel_st" value={urejenStik.tel_st} onChange={handleChange}/><br/>

        <button type="submit">Shrani</button>
      </form>
    </>
  );
};

export default UrediStik;