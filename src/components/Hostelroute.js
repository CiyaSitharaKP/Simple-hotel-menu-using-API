import React from 'react'
import {BrowserRouter} from 'react-router-dom';
import { Route,Routes } from 'react-router-dom';
import App from '../App';
import Moredetails from './Moredetails';

const Hostelroute = () => {
  return (
    <BrowserRouter >
    <Routes>
        <Route path='/' element={<App></App>}/>
        <Route path='more/:id' element = {<Moredetails></Moredetails>} />
    </Routes>
    </BrowserRouter>
  )
}

export default Hostelroute
