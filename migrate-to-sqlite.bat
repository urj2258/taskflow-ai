@echo off
echo Stopping server...
taskkill /F /IM node.exe 2>nul

echo.
echo Waiting for processes to release files...
timeout /t 3 /nobreak >nul

echo.
echo Generating Prisma Client for SQLite...
cd server
call npx prisma generate

echo.
echo Creating SQLite database...
call npx prisma db push --accept-data-loss

echo.
echo Database setup complete!
echo.
echo Starting server...
start cmd /k "npm run dev"

echo.
echo Server is starting in a new window...
echo Check the console for "DeepSeek loaded: true"
pause
