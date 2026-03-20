$ErrorActionPreference = 'Stop'

Set-Location $PSScriptRoot

go build -o backend.exe main.go

Write-Output 'Build complete. Starting backend.exe...'
./backend.exe
