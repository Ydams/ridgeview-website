# Inserts the expansion sections into teachos.html. Nothing else in the file is changed.
# Run from the repo folder that contains teachos.html.
$page    = Join-Path (Get-Location) "teachos.html"
$snippet = Join-Path (Get-Location) "teachos-expansion-section.html"
$marker  = "<!-- WHAT CHANGES -->"
$utf8    = New-Object System.Text.UTF8Encoding($false)

if (-not (Test-Path $page))    { Write-Host "teachos.html not found here."; exit 1 }
if (-not (Test-Path $snippet)) { Write-Host "teachos-expansion-section.html not found here."; exit 1 }

$html = [IO.File]::ReadAllText($page, $utf8)
$new  = [IO.File]::ReadAllText($snippet, $utf8)

if ($html.Contains('id="portals"')) { Write-Host "Already applied. Nothing to do."; exit 0 }
if (-not $html.Contains($marker))   { Write-Host "Marker not found. Stopping without changes."; exit 1 }

Copy-Item $page "$page.bak" -Force
$html = $html.Replace($marker, $new + $marker)
[IO.File]::WriteAllText($page, $html, $utf8)
Write-Host "Done. Backup saved as teachos.html.bak"
