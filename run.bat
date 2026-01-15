@echo off
REM Email Duplicate Remover - Quick Run Script
REM This will process input.txt and save the result to output.txt

echo.
echo ================================================
echo   Email Duplicate Remover
echo ================================================
echo.

REM Check if input.txt exists
if not exist "input.txt" (
    echo ERROR: input.txt not found!
    echo Please create an input.txt file with your email list.
    echo.
    pause
    exit /b 1
)

REM Run the Node.js script
node removeDuplicates.js input.txt output.txt

REM Check if the command was successful
if %ERRORLEVEL% EQU 0 (
    echo.
    echo SUCCESS! Check output.txt for the deduplicated list.
) else (
    echo.
    echo ERROR: Something went wrong. Make sure Node.js is installed.
)

echo.
pause




