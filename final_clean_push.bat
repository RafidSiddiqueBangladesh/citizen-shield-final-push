@echo off
echo.
echo --- STARTING FINAL CLEAN PUSH PROCEDURE ---
echo.

:: --- STEP 1: REMOVE OLD REMOTE LINK ---
echo 1. Removing old remote link (origin)...
git remote rm origin
if errorlevel 1 (
    echo [NOTE] 'origin' remote not found, proceeding with step 2.
) else (
    echo Successfully removed old 'origin'.
)
echo.

:: --- STEP 2: ADD NEW CLEAN REMOTE URL ---
echo 2. Adding the EXACT NEW remote URL: https://github.com/RafidSiddiqueBangladesh/democeay-new.git
git remote add origin https://github.com/RafidSiddiqueBangladesh/democeay-new.git
if errorlevel 1 (
    echo [ERROR] Failed to add new remote. Check if you are in the correct directory.
    pause
    exit /b 1
)
echo Successfully added new remote.
echo.

:: --- STEP 3: FORCE PUSH THE CLEAN HISTORY ---
echo 3. Force pushing clean 'master' branch to the new repository...
:: This force push ensures the single, clean local commit overwrites any rejected history on the remote.
git push -u origin master --force
if errorlevel 0 (
    echo.
    echo -------------------------------------------------------------------
    echo PUSH SUCCESSFUL! Your clean, history-free project is now on GitHub.
    echo Repository: https://github.com/RafidSiddiqueBangladesh/democeay-new.git
    echo -------------------------------------------------------------------
) else (
    echo.
    echo [CRITICAL ERROR] The push failed.
    echo Please check the URL spelling and ensure no files are currently open in other programs.
    echo.
)
pause