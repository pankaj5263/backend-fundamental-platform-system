import config from "../../config/index.js";
import pkg from "pg";

const { Pool } = pkg;

const pool = new Pool({
  connectionString: config.database.url,
});

pool
  .connect()
  .then(() => {
    console.log("PostgreSQL connected");
  })
  .catch((err) => {
    console.error("Database connection error", err);
  });

export default pool;
