@echo off
REM Hotel Sky-5: take the latest code from GitHub, unit tests, build, deploy to Firebase hosting.
REM Writes deploy_live_log.txt in this folder. Stops at the first failure.
cd /d "%~dp0"
set LOG=%~dp0deploy_live_log.txt
echo ==== START %DATE% %TIME% > "%LOG%"
echo [1/5] git pull >> "%LOG%"
git pull --ff-only origin main >> "%LOG%" 2>&1
if errorlevel 1 ( echo FAILED: git pull >> "%LOG%" & goto :end )
git log -1 --oneline >> "%LOG%" 2>&1
echo [2/5] npm install >> "%LOG%"
call npm install --no-audit --no-fund >> "%LOG%" 2>&1
if errorlevel 1 ( echo FAILED: npm install >> "%LOG%" & goto :end )
echo [3/5] unit tests >> "%LOG%"
call npx vitest run tests/unit >> "%LOG%" 2>&1
if errorlevel 1 ( echo FAILED: unit tests >> "%LOG%" & goto :end )
echo [4/5] build >> "%LOG%"
call npm run build >> "%LOG%" 2>&1
if errorlevel 1 ( echo FAILED: build >> "%LOG%" & goto :end )
echo [5/5] firebase deploy (hosting) >> "%LOG%"
where firebase >> "%LOG%" 2>&1
if errorlevel 1 (
  call npx -y firebase-tools deploy --only hosting >> "%LOG%" 2>&1
) else (
  call firebase deploy --only hosting >> "%LOG%" 2>&1
)
if errorlevel 1 ( echo FAILED: firebase deploy >> "%LOG%" & goto :end )
echo END OK %DATE% %TIME% >> "%LOG%"
:end
type "%LOG%"
pause
