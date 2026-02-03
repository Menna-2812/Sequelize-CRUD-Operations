import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";

const User = sequelize.define(
    "User",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        last_name: {
            type: DataTypes.STRING,
            allowNull: true,
        },

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true,
            },
        },

        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                checkPasswordLength(value) {
                    if (value.length <= 6) {
                        throw new Error("Password must be longer than 6 characters");
                    }
                },
            },
        },

        role: {
            type: DataTypes.ENUM("user", "admin"),
            defaultValue: "user",
        },
    },
    {
        timestamps: true,
        hooks: {
            beforeCreate(user) {
                if (user.name.length <= 2) {
                    throw new Error("Name must be longer than 2 characters");
                }
            },
        },
    }
);

export default User;
