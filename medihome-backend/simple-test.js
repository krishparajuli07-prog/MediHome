const mysql = require('mysql2/promise');

async function test() {
  try {
    console.log('Testing database connection...');
    
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'medihome'
    });
    
    console.log('✅ Connected to database!');
    
    const [rows] = await connection.execute('SELECT * FROM users WHERE email = ?', ['admin@medihome.com']);
    console.log('Found users:', rows.length);
    
    if (rows.length > 0) {
      console.log('Admin user details:', {
        id: rows[0].id,
        name: rows[0].name,
        email: rows[0].email,
        role: rows[0].role,
        status: rows[0].status
      });
    }
    
    await connection.end();
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

test(); 