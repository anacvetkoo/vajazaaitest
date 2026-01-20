import { Link } from "react-router";

function Menu(){
  return(
    <>
      <Link to="seznam-stikov">Seznam stikov</Link> &nbsp;
      <Link to="dodaj-stik">Dodaj stik</Link>
    </>
  );
};

export default Menu;