const mysql = require('mysql2/promise');

async function testAdminUser() {
  try {
    // Create connection - adjust these values to match your database setup
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '', // Add your MySQL password here if you have one
      database: 'medihome' // or 'medihome_db' depending on your setup
    });

    console.log('Connected to database successfully!');

    // Test query to find admin user
    const [rows] = await connection.execute(
      'SELECT id, name, email, password, role, status FROM users WHERE email = ?',
      ['admin@medihome.com']
    );

    if (rows.length === 0) {
      console.log('❌ No admin user found!');
      console.log('Please run the SQL script to create the admin user.');
    } else {
      const user = rows[0];
      console.log('✅ Admin user found:');
      console.log('ID:', user.id);
      console.log('Name:', user.name);
      console.log('Email:', user.email);
      console.log('Role:', user.role);
      console.log('Status:', user.status);
      console.log('Password hash:', user.password.substring(0, 20) + '...');
      
      // Test password verification
      const bcrypt = require('bcryptjs');
      const passwordMatch = await bcrypt.compare('admin123', user.password);
      console.log('Password verification for "admin123":', passwordMatch ? '✅ Correct' : '❌ Incorrect');
    }

    await connection.end();
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
    console.log('\nPlease check:');
    console.log('1. MySQL is running');
    console.log('2. Database "medihome" exists');
    console.log('3. Your MySQL credentials are correct');
  }
}

testAdminUser(); 