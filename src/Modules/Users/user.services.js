import User from "../../DB/Models/user.model.js";
import { ValidationError } from "sequelize";

// Signup 
export const signupUser = async (req, res) => {
  try {
    const { email, name, last_name, password, role } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const user = User.build({ email, name, last_name, password, role });
    await user.save();

    res.status(201).json({message: "User Added successfully", user});
  } catch (error) {
    if (error instanceof ValidationError) {
      return res.status(400).json({ errors: error.errors.map(e => e.message) });
    }
    res.status(500).json({ error: error.message });
  }
};

// Update User
export const updateUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);

    if (user) {
      await user.update(req.body, { validate: false });
      return res.status(200).json(user);
    } else {
      const newUser = User.build({ id, ...req.body });
      await newUser.save({ validate: false });
      return res.status(201).json({message: "User Updated successfully", newUser});
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Find user by email
export const getUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ message: "Email query is required" });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user by PK "excluding role"
export const getUserByIdExcludingRole = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id, { attributes: { exclude: ["role"] } });
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
