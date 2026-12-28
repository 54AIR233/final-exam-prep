@echo off
chcp 65001 >nul
setlocal
REM ============================================================
REM  一键推送到 GitHub 并启用 Pages（含全部资料）
REM  用法：先在 GitHub 网页建一个空仓库（不要初始化 README），
REM        然后双击本脚本，按提示输入仓库地址即可。
REM ============================================================

echo.
echo === 期末冲刺项目 · 一键推送 GitHub ===
echo.
set /p REPO="请输入 GitHub 仓库地址（如 https://github.com/54AIR233/final-exam-prep.git）: "
if "%REPO%"=="" goto :end

cd /d "%~dp0"

echo.
echo [1/5] 检查 git ...
git --version || (echo 未安装 git，请先安装 https://git-scm.com & goto :end)

echo [2/5] 初始化仓库并关联远程 ...
if not exist ".git" git init
git remote remove origin 2>nul
git remote add origin "%REPO%"

echo [3/5] 加入全部文件（含 docs/sources 原始资料）...
REM 临时允许资料入库：用 -f 添加被 .gitignore 排除的 sources
git add -A
git add -f docs/sources

echo [4/5] 提交 ...
git -c user.name="ExamPrep" -c user.email="local@example.com" commit -m "deploy: 完整项目含题库/策略/教材课件资料" 2>nul
if errorlevel 1 echo (无新改动，跳过提交)

echo [5/5] 推送到 main 分支 ...
git branch -M main
git push -u origin main --force

echo.
echo === 推送完成 ===
echo 接下来在 GitHub 网页：Settings - Pages - Build and deployment
echo   Source 选 "GitHub Actions"（已配 deploy.yml，push 即自动上线），
echo   或选 "Deploy from a branch" / main / root。
echo 1~2 分钟后访问 https://<用户名>.github.io/<仓库名>/
echo.
echo 提示：首次推送会要求输入 GitHub 账号和密码/token。
echo       密码处需填 Personal Access Token（不是登录密码），
echo       在 https://github.com/settings/tokens 生成，勾选 repo 权限。
echo.
:end
pause
