@echo off
echo Starting Stress Detection Subsystems...

echo Starting Python Machine Learning API...
start "Python ML API" cmd.exe /k "cd ml-model && if exist venv\Scripts\activate (call venv\Scripts\activate) else (echo No virtual environment found. Assuming system Python.) && python app.py"

echo Starting Node.js Backend Server...
start "Node.js Backend" cmd.exe /k "cd backend && npm run dev"

echo Starting React Frontend...
start "React Frontend Client" cmd.exe /k "cd frontend && npm run dev"

echo All systems initialized. Close the respective command prompt windows to stop servers.
pause
