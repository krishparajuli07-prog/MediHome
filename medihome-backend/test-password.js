const mysql = require('mysql2/promise');

const commonPasswords = ['', 'root', 'password', '123456', 'admin', 'mysql'];

async function testPassword(password) {
  try {
    console.log(`Testing password: "${password}"`);
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: password,
      database: 'medihome'
    });
    
    console.log(`✅ SUCCESS with password: "${password}"`);
    
    const [rows] = await connection.execute('SELECT * FROM users WHERE email = ?', ['admin@medihome.com']);
    console.log('Found admin users:', rows.length);
    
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
    return password;
  } catch (error) {
    console.log(`❌ Failed with password: "${password}"`);
    return null;
  }
}

async function findPassword() {
  console.log('Testing common MySQL root passwords...\n');
  
  for (const password of commonPasswords) {
    const result = await testPassword(password);
    if (result) {
      console.log(`\n🎉 Found working password: "${result}"`);
      console.log('\nNow create a .env file in the medihome-backend folder with:');
      console.log(`DB_PASSWORD=${result}`);
      return result;
    }
  }
  
  console.log('\n❌ None of the common passwords worked.');
  console.log('You need to reset your MySQL root password.');
  console.log('\nTo reset MySQL root password, run these commands in MySQL:');
  console.log('ALTER USER \'root\'@\'localhost\' IDENTIFIED BY \'newpassword\';');
  console.log('FLUSH PRIVILEGES;');
}

findPassword(); 