const PromptPreview = ({ formData }) => {
  if (!formData) return null;

  const {
    title,
    description,
    genre,
    style,
    instruments,
    emotion,
    cameraShot,
    cameraMovement,
    editingRhythm,
    ambiance,
    specialEffects,
    tempo,
    key,
    keywords,
    extraNotes,
    musicalMeter,
    musicalForm,
    era
  } = formData;

  // 🟨 Texto generado (tipo narrativo)
  const generatedPrompt = `🎬 Escena: ${description}.
🎼 Música: estilo ${style}, género ${genre}, con instrumentos como ${instruments}.
🎭 Emoción: ${emotion}, tempo ${tempo}, tonalidad ${key}.
🎥 Cámara: plano ${cameraShot}, movimiento ${cameraMovement}.
✂️ Ritmo de edición: ${editingRhythm}, ambiente: ${ambiance}, efectos: ${specialEffects}.
📐 Compás: ${musicalMeter}, forma: ${musicalForm}, época: ${era}.
📝 Palabras clave: ${keywords}.
📌 Notas extra: ${extraNotes}.`;

  // 🟩 Prompt en formato JSON
  const generatedJSON = {
    title,
    description,
    genre,
    style,
    instruments,
    emotion,
    cameraShot,
    cameraMovement,
    editingRhythm,
    ambiance,
    specialEffects,
    tempo,
    key,
    keywords,
    extraNotes,
    musicalMeter,
    musicalForm,
    era
  };

  return (
    <div className="bg-white mt-8 p-6 rounded-xl border border-gray-200 shadow space-y-6">
      <h2 className="text-xl font-bold text-[#3d35d8]">🎧 Prompt generado</h2>
      
      {/* Prompt tipo historia */}
      <pre className="whitespace-pre-wrap text-gray-800">{generatedPrompt}</pre>

      {/* Prompt JSON */}
      <div>
        <h3 className="text-lg font-semibold mt-4 text-[#3d35d8]">📦 Formato JSON</h3>
        <pre className="bg-gray-100 text-sm text-black p-4 rounded overflow-x-auto">
          {JSON.stringify(generatedJSON, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default PromptPreview;