import pool from "../../infrastructure/database/postgress.js";


export const findUserByEmail = async (email) => {
  const query = `
    SELECT * FROM users
    WHERE email = $1
  `;

  const result = await pool.query(query, [email]);

  return result.rows[0];
};

export const createUser = async (
  email,
  passwordHash
) => {
  const query = `
    INSERT INTO users(email, password_hash)
    VALUES($1, $2)
    RETURNING id, email, created_at
  `;

  const result = await pool.query(query, [
    email,
    passwordHash,
  ]);

  return result.rows[0];
};