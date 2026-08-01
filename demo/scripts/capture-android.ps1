# Vendora Demo Screenshot Capture Script (Android)
# Does NOT modify app source. Run while the app is open on an emulator/device.
#
# Usage (PowerShell):
#   .\demo\scripts\capture-android.ps1
#
# Requires: adb, running emulator with Vendora installed

$ErrorActionPreference = "Stop"
$Root = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
if (-not (Test-Path (Join-Path $Root "demo\screenshots\android"))) {
  $Root = Split-Path $PSScriptRoot -Parent
}
$OutDir = Join-Path $Root "demo\screenshots\android"
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$sdk = "$env:LOCALAPPDATA\Android\Sdk"
$adb = Join-Path $sdk "platform-tools\adb.exe"
if (-not (Test-Path $adb)) { $adb = "adb" }

function Capture([string]$name) {
  $tmp = "/sdcard/vendora_$name.png"
  $local = Join-Path $OutDir "$name.png"
  & $adb shell screencap -p $tmp
  & $adb pull $tmp $local | Out-Null
  & $adb shell rm $tmp
  Write-Host "Captured $name -> $local"
  Start-Sleep -Milliseconds 800
}

function Tap([int]$x, [int]$y) {
  & $adb shell input tap $x $y
  Start-Sleep -Milliseconds 1200
}

function TypeText([string]$text) {
  $escaped = $text -replace " ", "%s"
  & $adb shell input text $escaped
  Start-Sleep -Milliseconds 400
}

function Key([string]$keycode) {
  & $adb shell input keyevent $keycode
  Start-Sleep -Milliseconds 500
}

Write-Host "Waiting for device..."
& $adb wait-for-device
Start-Sleep -Seconds 2

# Launch app
& $adb shell monkey -p com.marketplacecustomer -c android.intent.category.LAUNCHER 1
Start-Sleep -Seconds 4

Capture "01-splash"

# Splash auto-navigates to Login after ~2.2s
Start-Sleep -Seconds 3
Capture "02-login"

# Fill login (tap email field roughly mid-screen — coords for Pixel 4 1080x2280)
# These coords are approximate for Pixel_4_API_32 portrait
Tap 540 720
TypeText "alex.morgan@email.com"
Key "KEYCODE_BACK"
Tap 540 880
TypeText "password"
Key "KEYCODE_BACK"
Capture "03-login-filled"

# Sign In button
Tap 540 1050
Start-Sleep -Seconds 3
Capture "04-home"

# Categories tab (~216 px increments for 5 tabs on 1080 width: centers ~108,324,540,756,972)
Tap 324 2200
Start-Sleep -Seconds 2
Capture "05-categories"

# Cart tab
Tap 540 2200
Start-Sleep -Seconds 2
Capture "06-cart-empty"

# Orders tab
Tap 756 2200
Start-Sleep -Seconds 2
Capture "07-orders"

# Account tab
Tap 972 2200
Start-Sleep -Seconds 2
Capture "08-account"

# Wallet
Tap 540 700
Start-Sleep -Seconds 2
Capture "09-wallet"
Key "KEYCODE_BACK"
Start-Sleep -Seconds 1

# Wishlist from account
Tap 540 820
Start-Sleep -Seconds 2
Capture "10-wishlist"
Key "KEYCODE_BACK"
Start-Sleep -Seconds 1

# Notifications
Tap 540 940
Start-Sleep -Seconds 2
Capture "11-notifications"
Key "KEYCODE_BACK"
Start-Sleep -Seconds 1

# Settings
Tap 540 1060
Start-Sleep -Seconds 2
Capture "12-settings"
Key "KEYCODE_BACK"
Start-Sleep -Seconds 1

# Addresses
Tap 540 580
Start-Sleep -Seconds 2
Capture "13-addresses"
Key "KEYCODE_BACK"
Start-Sleep -Seconds 1

# Home again + open search / product
Tap 108 2200
Start-Sleep -Seconds 2
Tap 540 180
Start-Sleep -Seconds 2
Capture "14-search"

Write-Host ""
Write-Host "Done. Screenshots saved to $OutDir"
Get-ChildItem $OutDir -Filter "*.png" | Select-Object Name, Length
