import React from "react";
import Button from "../components/Button";
import Gmail from "../assets/favicon/dark-mode-icon/gmail_icon_dark";
import BaselineWhatsapp from "../assets/favicon/dark-mode-icon/whatsapp_icon_dark";
import botCool from "../../public/3DAvatarImages/bot-coding.png";
import "../styles/maintance.css";
import { useState } from "react";
import { useEffect } from "react";

export default function Maintance() {
  const max = 100;

  const fechaInicial = "2026-12-23";
  const calcularDias = () => {
    const inicio = new Date(fechaInicial + "T00:00:00");
    const actual = new Date();

    const diferencia = actual.getTime() - inicio.getTime();

    return Math.max(0, Math.floor(diferencia / (1000 * 60 * 60 * 24)));
  };
  const [valueProgress, setValueProgress] = useState(calcularDias);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setValueProgress(calcularDias());
    }, 60000);
    return () => clearInterval(intervalo);
  }, []);
  return (
    <div className="maintance-container">
      <h1 className="maintance-title">Mantenimiento en progreso</h1>
      <div className="progress-container">
        <progress value={valueProgress} max={max}></progress>
        {valueProgress > 0 && (
          <span className="progress-value">{valueProgress}%</span>
        )}
      </div>
      <h3>Contactame por</h3>
      <div className="maintance-action-buttons">
        <Button
          Icon={Gmail}
          href={"mailto:carlostala.dev@gmail.com"}
          target={"_blank"}
          title={"Gmail"}
        />
        <Button
          Icon={BaselineWhatsapp}
          target={"_blank"}
          title={"Whatsapp"}
          href={"#"}
        />
      </div>
      <div className="image-continer">
        <img
          src={botCool}
          alt="image_maintance"
          width={200}
          height={200}
          className="image-avatar-bot"
        />
      </div>
    </div>
  );
}
