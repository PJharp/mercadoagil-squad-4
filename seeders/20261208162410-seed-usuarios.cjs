'use strict';

const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface) {
    if (process.env.NODE_ENV === 'production' ||
        process.env.DB_LOCAL !== 'pglite') {
      throw new Error('Seeder de usuarios permitido apenas no ambiente local PGlite');
    }

    const senhaHash = await bcrypt.hash('MercadoAgil@123', 10);

    await queryInterface.bulkInsert('usuarios', [
      {
        email: 'admin@mercadoagil.example',
        senha: senhaHash,
        papel: 'admin',
      },
      {
        email: 'maria.santos@example.com',
        senha: senhaHash,
        papel: 'cliente',
      },
      {
        email: 'joao.lima@example.com',
        senha: senhaHash,
        papel: 'cliente',
      },
      {
        email: 'ana.costa@example.com',
        senha: senhaHash,
        papel: 'cliente',
      },
      {
        email: 'contato@techbahia.example.com',
        senha: senhaHash,
        papel: 'vendedor',
      },
      {
        email: 'contato@livrariasol.example.com',
        senha: senhaHash,
        papel: 'vendedor',
      },
      {
        email: 'contato@casaverde.example.com',
        senha: senhaHash,
        papel: 'vendedor',
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('usuarios', {
      email: {
        [Sequelize.Op.in]: [
          'admin@mercadoagil.example',
          'maria.santos@example.com',
          'joao.lima@example.com',
          'ana.costa@example.com',
          'contato@techbahia.example.com',
          'contato@livrariasol.example.com',
          'contato@casaverde.example.com',
        ],
      },
    });
  },
};