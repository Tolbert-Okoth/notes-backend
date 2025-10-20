// src/models/User.js

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password_hash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  }, {
    // Sequelize options
    tableName: 'users', // Explicitly set the table name
    timestamps: false, // Disable createdAt and updatedAt columns if you don't have them
  });

  return User;
};