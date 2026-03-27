const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

app.get('/Papitas', (req, res) => {
    res.send('Hola como estas? A cuanto las papas');
});

app.get('/Sabritas', (req, res) => {
    const nombre = req.query.nombre;
    res.send(`las sabritas  ${nombre} estan a 26 varos`);
});

app.post('/Nombre', (req, res) => {
    const { nombre, edad } = req.body;
    res.send(`Hola ${nombre} tu te ves de ${edad} años`);
});

app.listen(3000, () => {
    console.log('Hola si hay papas en el servidor http://localhost:3000');
});



