# 虚话 ECHO - Demo 停止脚本
Write-Host ""
Write-Host "停止所有 Echo Demo 服务..." -ForegroundColor Yellow

# 停止前端 Node 进程
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force
Write-Host "  ✓ 前端服务已停止" -ForegroundColor Green

# 停止后端 Python uvicorn 进程  
Get-Process | Where-Object { $_.CommandLine -like "*uvicorn*" } -ErrorAction SilentlyContinue | Stop-Process -Force
Write-Host "  ✓ 后端服务已停止" -ForegroundColor Green

Write-Host ""
Write-Host "所有服务已停止。" -ForegroundColor Cyan
