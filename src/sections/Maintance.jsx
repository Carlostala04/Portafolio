import React from 'react'
import Button from '../components/Button'
import Gmail from '../assets/favicon/dark-mode-icon/gmail_icon_dark'
import BaselineWhatsapp from '../assets/favicon/dark-mode-icon/whatsapp_icon_dark'


export default function Maintance() {
  return (
    <div className='maintance-content'>
        <h1 className='maintance-title'>Mantenimiento en progreso</h1>
        <h3>Contactame por</h3>
        <div className="maintance-acttion-buttons">
          <Button Icon={Gmail} href={"mailto:carlostala.dev@gmail.com"} target={"_blank"} title={"Gmail"}/>
          <Button Icon={BaselineWhatsapp} target={"_blank"} title={"Whatsapp"} href={"#"} />
        </div>
        <div className="image-continer">

          <img src="" alt="image_maintance" />
        </div>
    </div>
  )
}
