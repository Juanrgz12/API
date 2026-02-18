const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para entender JSON
app.use(express.json());
app.use(cors());

// --- RUTA DE BIENVENIDA ---
app.get('/', (req, res) => {
    res.send('API de Geometría activa 🚀. Usa los endpoints /area o /perimetro');
});

// =======================
// CÁLCULO DE ÁREAS
// =======================

// 1. Área de Cuadrado (Lado * Lado)
app.post('/area/cuadrado', (req, res) => {
    const { lado } = req.body;
    if (!lado) return res.status(400).json({ error: 'Falta el valor del lado' });
    
    const resultado = lado * lado;
    res.json({ figura: 'Cuadrado', operacion: 'Area', lado, resultado });
});

// 2. Área de Círculo (Pi * Radio^2)
app.post('/area/circulo', (req, res) => {
    const { radio } = req.body;
    if (!radio) return res.status(400).json({ error: 'Falta el valor del radio' });

    const resultado = Math.PI * Math.pow(radio, 2);
    res.json({ figura: 'Circulo', operacion: 'Area', radio, resultado: resultado.toFixed(2) });
});

// 3. Área de Triángulo ((Base * Altura) / 2)
app.post('/area/triangulo', (req, res) => {
    const { base, altura } = req.body;
    if (!base || !altura) return res.status(400).json({ error: 'Faltan base o altura' });

    const resultado = (base * altura) / 2;
    res.json({ figura: 'Triangulo', operacion: 'Area', base, altura, resultado });
});

// =======================
// CÁLCULO DE PERÍMETROS
// =======================

// 1. Perímetro de Cuadrado (Lado * 4)
app.post('/perimetro/cuadrado', (req, res) => {
    const { lado } = req.body;
    if (!lado) return res.status(400).json({ error: 'Falta el valor del lado' });

    const resultado = lado * 4;
    res.json({ figura: 'Cuadrado', operacion: 'Perimetro', lado, resultado });
});

// 2. Perímetro de Círculo (2 * Pi * Radio)
app.post('/perimetro/circulo', (req, res) => {
    const { radio } = req.body;
    if (!radio) return res.status(400).json({ error: 'Falta el valor del radio' });

    const resultado = 2 * Math.PI * radio;
    res.json({ figura: 'Circulo', operacion: 'Perimetro', radio, resultado: resultado.toFixed(2) });
});

// 3. Perímetro de Rectángulo (2*Base + 2*Altura)
app.post('/perimetro/rectangulo', (req, res) => {
    const { base, altura } = req.body;
    if (!base || !altura) return res.status(400).json({ error: 'Faltan base o altura' });

    const resultado = (2 * base) + (2 * altura);
    res.json({ figura: 'Rectangulo', operacion: 'Perimetro', base, altura, resultado });
});

// --- INICIAR SERVIDOR ---
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});