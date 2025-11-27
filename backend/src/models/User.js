export default (sequelize, DataTypes) => {
  const User = sequelize.define("User", {
    id: { 
      type: DataTypes.INTEGER.UNSIGNED, 
      primaryKey: true, 
      autoIncrement: true 
    },
    name: { 
      type: DataTypes.STRING(255), 
      allowNull: false 
    },
    email: { 
      type: DataTypes.STRING(255), 
      allowNull: false,
      unique: {
        name: "unique_email_constraint",
        msg: "El email ya existe"
      }
    },
    password: { 
      type: DataTypes.STRING(255), 
      allowNull: false 
    },
    role: { 
      type: DataTypes.ENUM("user", "admin"), 
      defaultValue: "user" 
    }
  }, {
    tableName: "users"
  });

  return User;
};
