// server/db.js
const mysql = require('mysql2');

const pool = mysql.createPool({
    host: '127.0.0.1',  // แนะนำให้ใช้ 127.0.0.1 แทน localhost เพื่อลดปัญหาบางเครื่องหา IPv6 ไม่เจอ
    port: 3309,         // <--- แยก Port มาไว้ที่นี่ (ห้ามใส่รวมกับ host)
    user: 'root',
    password: '',
    database: 'borrowbook',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const promisePool = pool.promise();

// ตรวจสอบการเชื่อมต่อเบื้องต้น (Optional)
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
    } else {
        console.log('✅ Connected to MySQL Database on port 3309!');
        connection.release();
    }
});

module.exports = promisePool;