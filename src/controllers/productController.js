const fs = require('fs').promises;
const path = require('path');

const productsFilePath = path.join(__dirname, '..', '..', 'data', 'products.json');

const getProducts = async (req, res) => {
    try {
        const data = await fs.readFile(productsFilePath, 'utf-8');

        const products = JSON.parse(data);

        res.status(200).json(products);
    } catch (error) {
        console.error('Erro ao ler o arquivo de produtos:', error);
        res.status(500).json({ message: 'Erro interno no servidor' });
    } 
};

const createProduct = async (req, res) => {
    try {
        const data = await fs.readFile(productsFilePath, 'utf8');
        const products = JSON.parse(data);

        const newProduct = req.body;

        newProduct.id = Date.now().toString();

        products.push(newProduct);

        await fs.writeFile(productsFilePath, JSON.stringify(products, null, 2));

        res.status(201).json(newProduct);
    } catch (error) {
        console.error('Erro ao salvar o produto:', error);
        res.status(500).json({ message: 'Erro interno no servidor'});
    }
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await fs.readFile(productsFilePath, 'utf-8');
        const products = JSON.parse(data);

        const productIndex = products.findIndex(p => p.id === id);

        if ( productIndex === -1) {
            return res.status(404).json({message: 'Produto não encontrado' });
        }

        products[productIndex] = { ...products[productIndex], ...req.body };

        await fs.writeFile(productsFilePath, JSON.stringify(products, null, 2));
        res.status(200).json(products[productIndex]);
    } catch (error) {
        res.status(500).json({ message: 'Erro ao editar produto' });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await fs.readFile(productsFilePath, 'utf-8');
        const products = JSON.parse(data);

        const productIndex = products.findIndex(p => p.id === id);

        if (productIndex === -1) {
            return res.status(404).json({ message: 'Produto não encontrado' });
        }

        products.splice(productIndex, 1);

        await fs.writeFile(productsFilePath, JSON.stringify(products, null, 2));
        res.status(200).json({ message: "Produto deletado com sucesso" });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao deletar produto' });
    }
};

module.exports = { getProducts, createProduct, updateProduct, deleteProduct };