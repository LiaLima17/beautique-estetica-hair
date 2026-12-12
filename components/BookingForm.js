"use client";

import { useState } from "react";
import { whatsappLink } from "../lib/data";

const INTERESTS = [
  "Estética facial",
  "Estética corporal",
  "Salão de beleza",
  "Dia da Noiva & Spa",
  "Ainda não sei, quero uma indicação",
];

export default function BookingForm() {
  const [name, setName] = useState("");
  const [interest, setInterest] = useState(INTERESTS[0]);
  const [when, setWhen] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const lines = [
      "Oi, tudo bem?",
      name.trim() ? `Meu nome é ${name.trim()}.` : null,
      `Queria saber mais sobre ${interest.toLowerCase()} na Beautique.`,
      when.trim() ? `Tenho preferência por ${when.trim()}.` : null,
      "Pode me passar os horários disponíveis?",
    ].filter(Boolean);
    window.open(whatsappLink(lines.join(" ")), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="nome">Seu nome</label>
        <input
          id="nome"
          name="nome"
          type="text"
          autoComplete="name"
          placeholder="Como posso te chamar?"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="interesse">O que você procura</label>
        <select
          id="interesse"
          name="interesse"
          value={interest}
          onChange={(event) => setInterest(event.target.value)}
        >
          {INTERESTS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="quando">Dia ou horário de preferência</label>
        <input
          id="quando"
          name="quando"
          type="text"
          placeholder="Ex.: sábado de manhã"
          value={when}
          onChange={(event) => setWhen(event.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-primary btn-block">
        Enviar pelo WhatsApp
      </button>
      <p className="form-note">
        O botão abre o WhatsApp da Beautique com a mensagem pronta. Nada é enviado sem você confirmar lá.
      </p>
    </form>
  );
}
