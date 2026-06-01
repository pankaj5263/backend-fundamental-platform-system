import "./infrastructure/database/postgress.js";
import app from "./app.js";
import config from "./config/index.js";

const {app: {port}} = config;

app.listen(port, ()=>{
console.log("server running at port", port);
})
