
import React, { useState } from "react";

const estilos = ["Clásico", "Rock", "Jazz", "Pop", "Electrónico", "Reguetón", "Flamenco"];
const instrumentos = ["Piano", "Guitarra", "Violín", "Batería", "Sintetizador", "Flauta"];
const emociones = ["Tristeza", "Alegría", "Tensión", "Esperanza", "Miedo", "Euforia"];
const planos = ["General", "Primer plano", "Plano detalle"];
const movimientos = ["Traveling", "Zoom", "Paneo"];
const ritmos = ["Lento", "Rápido", "Moderado"];
const ambientes = ["Interior", "Exterior", "Espacio abierto", "Oscuro", "Iluminado"];
const efectos = ["Reverberación", "Eco", "Distorsión", "Delay"];
const compases = ["4/4", "3/4", "6/8"];
const formas = ["Estrofa-estribillo", "AABA", "Libre"];
const epocas = ["Edad Media", "Renacimiento", "Barroco", "Clásico", "Romanticismo", "Moderna"];
const generos = ["Instrumental", "Vocal", "Mixto"];
const tonalidades = ["Do mayor", "Re menor", "Mi mayor", "La menor"];
const tempos = ["Lento", "Moderado", "Rápido"];

const PromptForm = ({ onGenerate }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    genre: "",
    style: "",
    instruments: "",
    emotion: "",
    cameraShot: "",
    cameraMovement: "",
    editingRhythm: "",
    ambiance: "",
    specialEffects: "",
    tempo: "",
    key: "",
    keywords: "",
    extraNotes: "",
    musicalMeter: "",
    musicalForm: "",
    era: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate(form);
  };

  const renderSelect = (name, label, options) => (
    <div className="mb-4">
      <label className="block text-gray-700 font-semibold mb-1">{label}</label>
      <select
        name={name}
        value={form[name]}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded p-2"
      >
        <option value="">Selecciona una opción</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input className="border p-2 rounded" name="title" placeholder="Título" onChange={handleChange} />
        <input className="border p-2 rounded" name="description" placeholder="Descripción de la escena" onChange={handleChange} />
        {renderSelect("genre", "Género", generos)}
        {renderSelect("style", "Estilo", estilos)}
        {renderSelect("instruments", "Instrumentos", instrumentos)}
        {renderSelect("emotion", "Emoción", emociones)}
        {renderSelect("cameraShot", "Plano de cámara", planos)}
        {renderSelect("cameraMovement", "Movimiento de cámara", movimientos)}
        {renderSelect("editingRhythm", "Ritmo de edición", ritmos)}
        {renderSelect("ambiance", "Ambiente", ambientes)}
        {renderSelect("specialEffects", "Efectos especiales", efectos)}
        {renderSelect("tempo", "Tempo", tempos)}
        {renderSelect("key", "Tonalidad", tonalidades)}
        {renderSelect("musicalMeter", "Compás", compases)}
        {renderSelect("musicalForm", "Forma musical", formas)}
        {renderSelect("era", "Época", epocas)}
        <input className="border p-2 rounded" name="keywords" placeholder="Palabras clave" onChange={handleChange} />
        <input className="border p-2 rounded" name="extraNotes" placeholder="Notas extra" onChange={handleChange} />
      </div>
      <button type="submit" className="mt-6 w-full bg-[#0171d3] text-white p-3 rounded-lg font-bold">
        Generar Prompt
      </button>
    </form>
  );
};

export default PromptForm;
