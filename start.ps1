# 虚话 ECHO - Demo 本地启动脚本
# 使用方法：在 echo-demo 根目录下运行此脚本
# Start-Transcript 会记录日志到 ./start.log

$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "   虚话 ECHO — Demo 一键启动器" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""

# --- 1. 清理残留 Node 进程（防止端口占用） ---
Write-Host "[1/3] 清理残留 Node 进程..." -ForegroundColor Yellow
try {
    Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force
    Start-Sleep -Seconds 1
    Write-Host "     ✓ 已清理" -ForegroundColor Green
} catch {
    Write-Host "     (无需清理)" -ForegroundColor Gray
}

# --- 2. 启动后端 FastAPI 服务（后台运行） ---
Write-Host "[2/3] 启动后端 API 服务（端口 8000）..." -ForegroundColor Yellow
$backendPath = Join-Path $PSScriptRoot "backend"
$startBackend = Start-Process -FilePath "cmd.exe" -ArgumentList "/k title Echo-Backend && cd /d `"$backendPath`" && .venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000" -PassThru
Write-Host "     ✓ 后端已在新窗口启动 (PID: $($startBackend.Id))" -ForegroundColor Green

Start-Sleep -Seconds 2

# --- 3. 启动前端 Vite Dev Server（后台运行） ---
Write-Host "[3/3] 启动前端界面（端口 5175）..." -ForegroundColor Yellow
$frontendPath = Join-Path $PSScriptRoot "frontend"
$startFrontend = Start-Process -FilePath "cmd.exe" -ArgumentList "/k title Echo-Frontend && cd /d `"$frontendPath`" && npm run dev" -PassThru
Write-Host "     ✓ 前端已在新窗口启动 (PID: $($startFrontend.Id))" -ForegroundColor Green

Start-Sleep -Seconds 3

# --- 完成 ---
Write-Host ""
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "   ✅ 启动成功！" -ForegroundColor Green
Write-Host ""
Write-Host "   前端界面: http://localhost:5175" -ForegroundColor White
Write-Host "   后端 API: http://localhost:8000" -ForegroundColor White
Write-Host "   API 文档: http://localhost:8000/docs" -ForegroundColor White
Write-Host ""
Write-Host "   提示：如需配置 DeepSeek API Key，请编辑:" -ForegroundColor Gray
Write-Host "   backend/.env" -ForegroundColor Gray
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""
