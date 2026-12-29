import mysql from "mysql2/promise";
import { RowDataPacket } from "mysql2";

export interface Painting extends RowDataPacket {
  id: number;
  title: string;
  description: string | null;
  imageKey: string;
  contentType: string;
  imageUrl: string; // Added property for the image URL
}

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

const dbPort = Number(getRequiredEnv("DB_PORT"));

if (!Number.isInteger(dbPort) || dbPort < 1 || dbPort > 65535) {
  throw new Error("DB_PORT must be a valid port number");
}

export const db = mysql.createPool({
  host: getRequiredEnv("DB_HOST"),
  port: dbPort,
  user: getRequiredEnv("DB_USER"),
  password: getRequiredEnv("DB_PASSWORD"),
  database: getRequiredEnv("DB_NAME"),
  timezone: "Z",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});