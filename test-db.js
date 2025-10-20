require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅  Connection to Postgres successful');
    await sequelize.close();
  } catch (err) {
    console.error('❌  Unable to connect to Postgres:');
    console.error(err.message || err);
    process.exit(1);
  }
})();
