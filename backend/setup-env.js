const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function setupEnv() {
  console.log('📧 Gmail Contact Form Setup\n');
  console.log('This script will help you create a .env file with your Gmail configuration.\n');

  // Check if .env already exists
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const overwrite = await question('⚠️  .env file already exists. Overwrite? (y/n): ');
    if (overwrite.toLowerCase() !== 'y') {
      console.log('Cancelled.');
      rl.close();
      return;
    }
  }

  // Get MongoDB URI
  const mongoUri = await question('MongoDB URI (press Enter for default: mongodb://localhost:27017/multi-service): ');
  
  // Get Gmail App Password
  console.log('\n📝 To get your Gmail App Password:');
  console.log('1. Go to: https://myaccount.google.com/apppasswords');
  console.log('2. Make sure 2-Step Verification is enabled');
  console.log('3. Generate a new app password for "Mail"');
  console.log('4. Copy the 16-character password (remove spaces)\n');
  
  const appPassword = await question('Enter your Gmail App Password: ');

  if (!appPassword || appPassword.trim() === '') {
    console.log('❌ App Password is required. Exiting.');
    rl.close();
    return;
  }

  // Build .env content
  const envContent = `# MongoDB Configuration
MONGODB_URI=${mongoUri.trim() || 'mongodb://localhost:27017/multi-service'}

# Server Configuration
PORT=5000
HOST=0.0.0.0
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:5173,http://localhost:5174

# Admin Authentication
ADMIN_USER=admin
ADMIN_PASS=password

# Gmail Configuration for Contact Form Emails
GMAIL_USER=nallavikram333779@gmail.com
GMAIL_APP_PASSWORD=${appPassword.trim()}
CONTACT_EMAIL=nallavikram333779@gmail.com
`;

  // Write .env file
  try {
    fs.writeFileSync(envPath, envContent, 'utf8');
    console.log('\n✅ .env file created successfully!');
    console.log('\n📧 Your Gmail is configured: nallavikram333779@gmail.com');
    console.log('\n🚀 Next steps:');
    console.log('1. Restart your backend server');
    console.log('2. Test the contact form');
    console.log('3. Check your email for notifications!\n');
  } catch (error) {
    console.error('❌ Error creating .env file:', error.message);
  }

  rl.close();
}

setupEnv().catch(console.error);

