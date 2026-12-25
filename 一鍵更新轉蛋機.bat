@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Artale 轉蛋機 - 一鍵同步官方最新機率庫

echo.
echo ========================================================
echo   Artale 楓之谷轉蛋機 - 一鍵自動更新工具
echo ========================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [錯誤] 找不到 Node.js，請先安裝 Node.js 後再執行！
    pause
    exit /b 1
)

node sync-gacha.js
if errorlevel 1 (
    echo.
    echo [錯誤] 同步失敗，請檢查網路連線或上方錯誤訊息。
    pause
    exit /b 1
)

echo.
set "PUSH_CHOICE=Y"
set /p "PUSH_CHOICE=是否要自動上傳並同步到 GitHub 線上版？ [Y/N] (直接按 Enter 預設為 Y): "
if /i "%PUSH_CHOICE%"=="Y" goto DO_PUSH
if /i "%PUSH_CHOICE%"=="yes" goto DO_PUSH

echo.
echo 已完成本機更新（未推送至 GitHub）。您可以直接開啟 index.html 測試！
pause
exit /b 0

:DO_PUSH
set "GIT_BIN=git"
where git >nul 2>nul
if errorlevel 1 (
    if exist "C:\Program Files\Git\cmd\git.exe" (
        set "GIT_BIN=C:\Program Files\Git\cmd\git.exe"
    ) else (
        echo [錯誤] 找不到 Git，無法自動推送，但本機檔案已更新完成！
        pause
        exit /b 1
    )
)

echo.
echo 正在提交並推送至 GitHub...
"%GIT_BIN%" add index.html pools.js sync-gacha.js "一鍵更新轉蛋機.bat"
"%GIT_BIN%" commit -m "chore: auto-sync latest Artale gacha pools"
"%GIT_BIN%" push origin master
"%GIT_BIN%" push pages master:main

echo.
echo ========================================================
echo   全部完成！GitHub 線上版約 30~60 秒後自動生效。
echo   線上網址: https://taiwanlanjoe.github.io/Artale_Gashapon-machine/
echo ========================================================
echo.
pause
