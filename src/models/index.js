// src/models/index.js
const fs = require('fs');
const path = require('path');
const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const DATABASE_URL = process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/notes_db';

const sequelize = new Sequelize(DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
});

const db = { sequelize, Sequelize };

// load model files from same directory (except this file)
const modelsDir = __dirname;
fs.readdirSync(modelsDir)
  .filter(file => file !== 'index.js' && file.endsWith('.js'))
  .forEach(file => {
    const modelDef = require(path.join(modelsDir, file));
    // modelDef might be a function(export) - follow pattern in note.js
    const model = modelDef(sequelize, DataTypes);
    db[model.name] = model;
  });

// if there are associations, define them here (none for now)

module.exports = db;

