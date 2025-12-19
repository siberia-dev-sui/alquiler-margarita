const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Servir archivos estáticos desde la carpeta 'src'
// IMPORTANTE: Esto asegura que el index.html y todos sus assets se carguen exactamente como fueron exportados.
app.use(express.static(path.join(__dirname, 'src')));

// Rutas de API (Placeholder para futuras integraciones)
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', architecture: 'Vanilla Fidelity' });
});

// Ruta para el formulario de contacto (Próximamente AWS SES)
app.post('/api/contact', (req, res) => {
    console.log('Datos recibidos:', req.body);
    res.json({ success: true, message: 'Message received (Vanilla Backend)' });
});

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'src', 'index.html')); // Fallback al home
});

// Condicional para evitar que app.listen bloquee el despliegue en Vercel
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`🚀 Servidor Vanilla Fidelity corriendo en http://localhost:${PORT}`);
        console.log(`📁 Sirviendo archivos desde: ${path.join(__dirname, 'src')}`);
    });
}

// Exportar app para Vercel
module.exports = app;
