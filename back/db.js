const pg = require("pg");
const env = require("dotenv").config();


const pool = new pg.Pool({
    connectionString: process.env.DB_STRING,
    ssl: {
        rejectUnauthorized: false
    },
});

module.exports = pool;