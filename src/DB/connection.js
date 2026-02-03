import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config({ path: "./src/config/dev.env" });

export const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  dialect: "mysql",
  logging: false,
});

export const connectDB = async () =>{
  try{
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch(error){
    console.log("unable to connect to the database.", error);
  }
}

export const synctables = async () =>{
  try{
    await sequelize.sync();
    console.log("Tables Synced");
  } catch (error) {
    console.log("Unable to Sync to database", error.message)
  }
};
