import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import DodajStik from './components/DodajStik.tsx';
import SeznamStikov from './components/SeznamStikov.tsx';
import UrediStik from './components/UrediStik.tsx';

const router = createBrowserRouter(
  [
    {path:'/',
    element: <App/>,
  children:[{
    path: 'dodaj-stik',
    element: <DodajStik/>
  },
{
    path: 'seznam-stikov',
    element: <SeznamStikov/>
  },
{
    path: 'seznam-stikov/uredi-stik/:idStika',
    element: <UrediStik/>
  }]
}
  ]
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
