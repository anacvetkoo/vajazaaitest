import './App.css'
import { Outlet } from 'react-router'
import Menu from './components/Menu';
import { useState, useEffect } from 'react';
import Stik from './interfaces/Stik';
import axios from 'axios';

export type contextType ={
  stiki: Stik[],
  dodajStik: (stik:Stik) => void,
  urediStik: (stik:Stik) => void
}

function App() {
  const [stiki, setStiki] = useState<Stik[]>([]);

  useEffect(()=>{
  const fetchStiki = async () => {
     try{
    const response = await axios.get('http://localhost:3000/stiki');
    setStiki(response.data);
  }catch(err){
    console.log(err)
  }
  }
 fetchStiki()
  }
,[]);

  const urediStik = async (stik:Stik) => {
    try{
      const response = await axios.put(`http://localhost:3000/stiki/${stik.id}`, stik);
      setStiki(prev =>
        prev.map(s => s.id === stik.id ? response.data : s)
      );
    }catch(err){
      console.log(err);
    }
  }

  const dodajStik = async (stik:Stik) => {
    try{
      const response = await axios.post('http://localhost:3000/stiki', stik);
      setStiki(prev => [...prev, response.data]);
    }catch(err){
      console.log(err);
    }
  }

  return (
    <>
      <Menu/>
      <Outlet context={{stiki, dodajStik, urediStik}}/>
    </>
  )
}

export default App
