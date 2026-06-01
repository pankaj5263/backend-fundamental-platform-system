import dotenv from "dotenv";

dotenv.config({
  path: "../../.env",
});

const config = {
  app: {
    port: process.env.PORT || 8080,
    nodeEnv: process.env.NODE_ENV || "development",
  },

  database: {
    url: process.env.DATABASE_URL,
  },

  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
  },
};

export default config;
