const express = require('express');
const cors = require('cors');
const app = express();
const port = 3333;
const productRoutes = require('./src/routes/productRoutes');
const userRoutes = require('./src/routes/userRoutes');

app.use(cors());

app.use(express.json());

app.use('/products', productRoutes);
app.use('/users', userRoutes);

app.get('/', (req, res) => {
    res.send('API do E-commerce rodando perfeitamente com CORS habilitado!');
});

app.listen(port, () => {
    console.log(`Servidor ativo em http://localhost:${port}`);
});



