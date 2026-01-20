import { useOutletContext } from "react-router";
import {contextType} from "../App";
import { Link } from "react-router";


function SeznamStikov(){
  const {stiki} = useOutletContext<contextType>();



  return(
    <>
      <h1>Seznam stikov</h1>
      {stiki.map(stik => 
      <p>{stik.ime} {stik.priimek}: {stik.tel_st} <Link to={`uredi-stik/${stik.id}`} key={stik.id}>Uredi</Link></p>
      
      )}
    </>
  );
};

export default SeznamStikov;