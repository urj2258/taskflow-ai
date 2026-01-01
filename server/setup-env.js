
const fs = require('fs');
const path = require('path');

const content = `PORT=5001
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_SECURE=false
MAIL_AUTH_USER=urjoffical@gmail.com
MAIL_AUTH_PASS="uiof djac irkw bsyi"
DATABASE_URL="postgresql://postgres:Umer%4078600@localhost:5432/task-manager"
JWT_SECRET=supersecretkey
DEEPSEEK_API_KEY=your_api_key_here
`;

const envPath = path.join(__dirname, '..', '.env');
fs.writeFileSync(envPath, content);
console.log('.env file updated in project root');
