
import React from "react";

const PromptActions = ({ formData }) => {
  const handleCopy = () => {
    const text = JSON.stringify(formData, null, 2);
    navigator.clipboard.writeText(text);
    alert("Copiado al portapapeles");
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([JSON.stringify(formData, null, 2)], { type: "application/json" });
    element.href = URL.createObjectURL(file);
    element.download = "prompt.json";
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="flex gap-4 justify-end mt-4">
      <button onClick={handleCopy} className="bg-[#0da84a] text-white px-4 py-2 rounded-lg font-semibold">
        Copiar JSON
      </button>
      <button onClick={handleDownload} className="bg-[#ffaa00] text-white px-4 py-2 rounded-lg font-semibold">
        Descargar JSON
      </button>
    </div>
  );
};

export default PromptActions;
