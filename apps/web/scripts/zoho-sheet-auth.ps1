<#
  Zoho Sheet OAuth for the website's enquiry register (Server-based client
  "INX Corporate Website - Preview Sheet", India data centre). Windows PowerShell 5.1+.

  Default: asks for the Client ID and Secret (hidden), opens Zoho consent in the browser, receives the
  code on http://localhost:8765/zoho/callback (state-checked), exchanges it once, proves the refresh
  token works by reading the TEST worksheet, then stores the three values in Vercel PREVIEW as
  Sensitive variables through the Vercel API (your logged-in Vercel CLI token). Nothing secret is
  printed, written to disk or put in a URL. No automatic retries (Zoho rate-limits token calls).

  -StatusFile <path>: also appends the same non-secret progress lines (OK / FAILED) to that file.

  -CheckOnly: asks for Client ID, Secret and refresh token (hidden), proves they work, stores nothing.

  -Production -Workbook <LIVE workbook ID>: same flow for the separate client "INX Corporate Website -
  Production Sheet", validated against the LIVE workbook's "Website Enquiries" tab, stored in Vercel
  PRODUCTION only (Sensitive). Asks you to type PRODUCTION before anything is requested or stored.
  Run it only with the owner's approval for that change.

  Run from apps/web:  powershell -ExecutionPolicy Bypass -File scripts\zoho-sheet-auth.ps1 [-CheckOnly]
                      [-Production -Workbook <id>]
#>
param([switch]$CheckOnly, [int]$Port = 8765, [string]$StatusFile, [switch]$Production, [string]$Workbook)
$ErrorActionPreference = "Stop"
# Windows PowerShell 5.1 may default to TLS 1.0/1.1, which Zoho and Vercel refuse.
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

function Say([string]$Line) {
  Write-Host $Line
  if ($StatusFile) { Add-Content -Path $StatusFile -Value ("{0:HH:mm:ss} {1}" -f (Get-Date), $Line) }
}
# Any failure: report the non-secret error text (HTTP status / provider error code) and stop. No retries.
trap {
  $detail = if ($_.ErrorDetails.Message) { " | " + $_.ErrorDetails.Message.Substring(0, [Math]::Min(200, $_.ErrorDetails.Message.Length)) } else { "" }
  Say ("FAILED: " + $_.Exception.Message + $detail)
  break
}

$Accounts = "https://accounts.zoho.in"
$Sheet = "https://sheet.zoho.in"
$TestWorkbook = "4tcp2dd6f60bcf03b4285b83423b83ee76afb"
if ($Production) {
  # Production: the LIVE workbook must be named explicitly and can never be the test workbook.
  if ($Workbook -notmatch '^[A-Za-z0-9]{20,64}$') { throw "-Production needs -Workbook <LIVE workbook ID>." }
  if ($Workbook -eq $TestWorkbook) { throw "-Workbook is the TEST workbook; Production must use the live workbook." }
  $Target = "production"; $Label = "PRODUCTION"; $Book = "LIVE"
  if ((Read-Host "This stores Zoho credentials in Vercel PRODUCTION. Type PRODUCTION to continue") -cne "PRODUCTION") {
    throw "Not confirmed. Nothing was requested or stored."
  }
} else {
  $Workbook = $TestWorkbook; $Target = "preview"; $Label = "Preview"; $Book = "TEST"
}
$Worksheet = "Website Enquiries"
$Scope = "ZohoSheet.dataAPI.UPDATE,ZohoSheet.dataAPI.READ"
$Redirect = "http://localhost:$Port/zoho/callback"
$ProjectId = "prj_Yw5mnpCXXxDjdHMSIYSABGnfoTk3"           # Vercel inx-corporate
$TeamId = "team_T40bY1p98aTQu5Nn3x7SFcwR"

function Read-Secret([string]$Prompt) {
  $s = Read-Host $Prompt -AsSecureString
  $b = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)
  try { ([Runtime.InteropServices.Marshal]::PtrToStringBSTR($b)).Trim() }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($b) }
}

function Test-SheetAccess([string]$Id, [string]$Secret, [string]$Refresh) {
  $t = Invoke-RestMethod -Method Post -Uri "$Accounts/oauth/v2/token" -Body @{
    grant_type = "refresh_token"; client_id = $Id; client_secret = $Secret; refresh_token = $Refresh
  }
  if (-not $t.access_token) { throw "Refresh token did not return an access token (error: $($t.error))." }
  Say "OK  refresh token returns an access token"
  $r = Invoke-RestMethod -Method Post -Uri "$Sheet/api/v2/$Workbook" `
    -Headers @{ Authorization = "Zoho-oauthtoken $($t.access_token)" } `
    -Body @{ method = "worksheet.records.fetch"; worksheet_name = $Worksheet; count = "1" }
  if ($r.status -ne "success") { throw "Reading '$Worksheet' failed (error code: $($r.error_code))." }
  Say "OK  read access to the $Book workbook, worksheet '$Worksheet'"
}

$ClientId = (Read-Host "Zoho Client ID").Trim()
$ClientSecret = Read-Secret "Zoho Client Secret (hidden)"

if ($CheckOnly) {
  $Refresh = Read-Secret "Zoho refresh token (hidden)"
  Test-SheetAccess $ClientId $ClientSecret $Refresh
  Say "Check complete. Nothing was stored."
  return
}

# 1. Consent in the browser; the code comes back to a one-shot local listener.
$state = [guid]::NewGuid().ToString("N")
$q = "scope=" + [uri]::EscapeDataString($Scope) + "&client_id=" + [uri]::EscapeDataString($ClientId) +
  "&response_type=code&access_type=offline&prompt=consent&redirect_uri=" +
  [uri]::EscapeDataString($Redirect) + "&state=$state"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/zoho/")
$listener.Start()
try {
  Start-Process "$Accounts/oauth/v2/auth?$q"
  Say "Approve access in the browser (waiting up to 5 minutes)..."
  $pending = $listener.BeginGetContext($null, $null)
  if (-not $pending.AsyncWaitHandle.WaitOne(300000)) { throw "Timed out waiting for Zoho consent." }
  $ctx = $listener.EndGetContext($pending)
  $params = $ctx.Request.QueryString
  $html = [Text.Encoding]::UTF8.GetBytes("<p>Done. You can close this tab and return to PowerShell.</p>")
  $ctx.Response.ContentType = "text/html; charset=utf-8"
  $ctx.Response.OutputStream.Write($html, 0, $html.Length)
  $ctx.Response.Close()
} finally { $listener.Stop() }

if ($params["state"] -ne $state) { throw "State mismatch: the callback was not from this request. Aborted." }
if ($params["error"]) { throw "Zoho refused consent: $($params['error'])" }
if (-not $params["code"]) { throw "No authorization code in the callback." }

# 2. One exchange (POST body, never the URL).
$tok = Invoke-RestMethod -Method Post -Uri "$Accounts/oauth/v2/token" -Body @{
  grant_type = "authorization_code"; client_id = $ClientId; client_secret = $ClientSecret
  redirect_uri = $Redirect; code = $params["code"]
}
if (-not $tok.refresh_token) { throw "No refresh token returned (error: $($tok.error)). Do not retry at once; Zoho rate-limits this." }
$Refresh = $tok.refresh_token
Say "OK  authorization code exchanged"

# 3. Prove it works before storing anything.
Test-SheetAccess $ClientId $ClientSecret $Refresh

# 4. Store in Vercel, one environment only (Preview by default, Production with -Production), as Sensitive.
$vt = (Get-Content (Join-Path $env:APPDATA "com.vercel.cli\Data\auth.json") -Raw | ConvertFrom-Json).token
$vars = [ordered]@{
  ZOHO_SHEET_CLIENT_ID = $ClientId; ZOHO_SHEET_CLIENT_SECRET = $ClientSecret; ZOHO_SHEET_REFRESH_TOKEN = $Refresh
}
foreach ($k in $vars.Keys) {
  $body = @{ key = $k; value = $vars[$k]; type = "sensitive"; target = @($Target) } | ConvertTo-Json
  $null = Invoke-RestMethod -Method Post -ContentType "application/json" -Body $body `
    -Uri "https://api.vercel.com/v10/projects/$ProjectId/env?teamId=$TeamId&upsert=true" `
    -Headers @{ Authorization = "Bearer $vt" }
  Say "OK  $k stored in Vercel ($Label only, Sensitive)"
}
$ClientSecret = $null; $Refresh = $null; $vt = $null; $tok = $null
Say "Done. Tell Claude 'Zoho stored' ($Label) so it can verify the variables."
