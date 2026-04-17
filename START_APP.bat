@echo off
echo ========================================
echo   Online Pharmacy System - Launcher
echo ========================================
echo.
echo Starting the application...
echo.

cd frontend

echo Installing dependencies (if needed)...
call npm install

echo.
echo Starting development server...
echo.
echo The application will open in your browser at:
echo http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

call npm start

pause
