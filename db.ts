import sql from 'mssql';
import dotenv from 'dotenv';
dotenv.config({path: './.env'});

const dbconfig = {
  user: "sa",
  password: "Strongpassword_1@",
  server: process.env.DB_SERVER,      // e.g. "HOME-DESKTOP-2" or "."
  database: process.env.DB_NAME,      // e.g. "DatingApp"
  driver: "mssql",
  options: {
    trustedConnection: true,
    trustServerCertificate: true
  }
};

const poolPromise = new sql.ConnectionPool(dbconfig)
  .connect()
  .then(pool => {
    console.log("✅ SQL Server connected");
    return pool;
  })
  .catch(err => {
    console.error("❌ Database connection failed:", JSON.stringify(err, null, 2));
    if (err.originalError) {
        console.error("🔍 Original error:", JSON.stringify(err.originalError, null, 2));
    }
    throw err;

    // console.error("❌ Database connection failed:", err.message, err); 
    // throw err;

    // console.error("❌ Database connection failed:", err);
    // throw err;
  });

export {sql, poolPromise, dbconfig };
