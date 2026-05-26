const fs = require('fs').promises;
const path = require('path');

const usersFilePath = path.join(__dirname, '..', '..', 'data', 'users.json');

const getUsers = async (req, res) => {
    try {
        const data = await fs.readFile(usersFilePath, 'utf-8');
        res.status(200).json(JSON.parse(data));
    } catch (error) {
        res.status(500).json({ message: 'Erro ao ler usuários' });
    }
};

const createUser = async (req, res) => {
    try {
        const data = await fs.readFile(usersFilePath, 'utf-8');
        const users = JSON.parse(data);

        const newUser = req.body;

        if (!newUser.name || !newUser.email) {
            return res.status(400).json({ error: 'Name and email are required' });
        }
        
        newUser.id = Date.now().toString();

        users.push(newUser);
        await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2));

        res.status(201).json(newUser);
    } catch (error) {
        console.error('Erro ao salvar usuário:', error);
        res.status(500).json({ message: 'Erro ao salvar usuário' });
    }
};

module.exports = { getUsers, createUser };