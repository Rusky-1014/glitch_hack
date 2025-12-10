@echo off
echo ================================================
echo   Cyclone Sentinel - Development Environment
echo ================================================
echo.

echo [1/3] Starting Backend Server...
start "Cyclone Sentinel Backend" cmd /k "cd server && npm run dev"

timeout /t 3 /nobreak >nul

echo [2/3] Starting Frontend Server...
start "Cyclone Sentinel Frontend" cmd /k "npm run dev"

echo [3/3] Done!
echo.
echo ================================================
echo   Servers Starting...
echo ================================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Press any key to open browser...
pause >nul

start http://localhost:5173

echo.
echo Close this window anytime (servers run in separate windows)
timeout /t 5 >nul
