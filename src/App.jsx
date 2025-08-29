
import React, { useState } from "react";
import PromptForm from "./PromptForm";
import PromptPreview from "./PromptPreview";
import PromptActions from "./PromptActions";

const App = () => {
  const [formData, setFormData] = useState(null);

  const handleGenerate = (data) => {
    setFormData(data);
  };

  return (
    <div className="min-h-screen bg-[#3d35d8] p-6 font-sans">
      <div className="max-w-4xl mx-auto bg-[#fffcea] shadow-lg rounded-2xl p-8">
        <img
          src="https://i.postimg.cc/d37YBF2f/consigue-tus-prompts-musicales-con.gif"
          alt="Cabecera Promptify"
          className="w-full rounded-xl shadow mb-6"
        />
        <PromptForm onGenerate={handleGenerate} />
        {formData && (
          <>
            <PromptPreview formData={formData} />
            <PromptActions formData={formData} />
          </>
        )}
      </div>
    </div>
  );
};

export default App;
