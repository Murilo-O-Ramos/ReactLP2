import React from "react";
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'

import Home from '../views/ConsultaHome'
import Consultas from '../views/ConsultaDetalhes'

export default function Rotas(){
    return(
        <Router>
            <Routes>
                <Route path="/" element ={<Home/>}/>
                <Route path="/formulario" element ={<Consultas/>}/>
                <Route path="/formulario/:idC" element={<Consultas/>}/>
            </Routes>
        </Router>
    )
}