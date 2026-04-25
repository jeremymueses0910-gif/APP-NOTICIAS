const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

const techNews = [
    { title: "NVIDIA revela arquitectura Blackwell para IA", source: "TechPowerUp", image: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?auto=format&fit=crop&w=500&q=80", description: "La nueva GPU promete un rendimiento 30 veces superior para modelos de lenguaje masivos." },
    { title: "OpenAI presenta GPT-5: Razonamiento Avanzado", source: "AI News", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=500&q=80", description: "Se filtran los primeros benchmarks que muestran superación del test de Turing complejo." },
    { title: "Computación Cuántica alcanza los 1000 qubits", source: "Quantum Mag", image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=500&q=80", description: "Científicos logran corregir errores mediante un nuevo sistema de entrelazamiento fotónico." },
    { title: "Starship completa vuelo orbital exitoso", source: "SpaceX", image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=500&q=80", description: "La nave más grande de la historia logra aterrizar verticalmente en la plataforma oceánica." },
    { title: "Neuralink implementa primer chip en humano", source: "BioTech", image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=500&q=80", description: "El paciente logra controlar dispositivos digitales solo con el pensamiento de forma fluida." },
    { title: "Baterías de Estado Sólido para 2025", source: "AutoTech", image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=500&q=80", description: "Toyota confirma autonomía de 1,200km con cargas de solo 10 minutos para sus vehículos." },
    { title: "Apple Vision Pro 2: Interfaces neuronales", source: "Apple Insider", image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=500&q=80", description: "La nueva generación de visores eliminará la necesidad de controles manuales mediante sensores oculares." },
    { title: "Ciberataque masivo afecta infraestructuras", source: "CyberGuard", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=500&q=80", description: "Un grupo desconocido utiliza IA generativa para vulnerar protocolos de cifrado gubernamentales." },
    { title: "Microsoft lanza Windows Core Modular", source: "Windows Blog", image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=500&q=80", description: "Un kernel ligero diseñado específicamente para dispositivos con IA integrada y bajo consumo." },
    { title: "Fusión Nuclear logra ganancia neta récord", source: "Science Daily", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=500&q=80", description: "El reactor ITER mantiene el plasma estable por más de 10 minutos consecutivos generando energía limpia." }
];

app.get('/api/news', (req, res) => res.json({ data: techNews }));

app.listen(PORT, () => console.log(`🚀 ONLINE: http://localhost:${PORT}`));