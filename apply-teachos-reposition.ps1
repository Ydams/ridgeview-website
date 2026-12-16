# Repositions the visible TeachOS page copy as a full school management platform.
# SEO (title, meta, Open Graph, Twitter, structured data) is NOT touched.
# Run from the repo folder that contains teachos.html.
$page = Join-Path (Get-Location) "teachos.html"
$utf8 = New-Object System.Text.UTF8Encoding($false)
if (-not (Test-Path $page)) { Write-Host "teachos.html not found here."; exit 1 }
$html = [IO.File]::ReadAllText($page, $utf8)

$pairs = @(
  @(
@'
<h1>Five hours back for every teacher. <em>Every week.</em></h1>
'@.Trim(),
@'
<h1>Your whole school, <em>on one platform.</em></h1>
'@.Trim()
  ),
  @(
@'
<p class="tos-lead">TeachOS is the operating system for Nigerian schools and teachers. It writes complete, NERDC-aligned lesson notes, schemes of work and assessments in seconds, and gives school leaders one honest view of the school day.</p>
'@.Trim(),
@'
<p class="tos-lead">TeachOS is a school management platform built for Nigerian schools. Teachers plan, teach and record, school leaders see the whole school day on one screen, parents and students have portals of their own, and fees are invoiced in the same place. AI-written lesson notes give teachers about five hours back every week.</p>
'@.Trim()
  ),
  @(
@'
<h2>One platform. <em>Every teaching task.</em></h2>
'@.Trim(),
@'
<h2>One platform. <em>Every part of the school.</em></h2>
'@.Trim()
  ),
  @(
@'
<p>A Nigerian-built platform that replaces the notebooks, Word documents and WhatsApp groups teachers juggle today. Teachers sign in on a phone or computer and have every tool from day one.</p>
'@.Trim(),
@'
<p>A Nigerian-built platform that replaces the notebooks, Word documents, spreadsheets and WhatsApp groups a school juggles today. Teachers, school leaders, parents and students each sign in to a space of their own.</p>
'@.Trim()
  ),
  @(
@'
ready for classes, registers and the portals.</p></article></div>
'@.Trim(),
@'
ready for classes, registers and the portals.</p></article></div>
  <p class="tos-note"><span class="tos-note-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg></span><span><b>Financial inclusion, coming soon.</b> We are in discussion with fintech partners to help parents spread the cost of school fees through access to credit.</span></p>
'@.Trim()
  )
)

# Check every target exists exactly once before changing anything
foreach ($p in $pairs) {
  $n = ([regex]::Matches($html, [regex]::Escape($p[0]))).Count
  if ($n -ne 1) { Write-Host "Expected 1 match but found $n for: $($p[0].Substring(0, [Math]::Min(70, $p[0].Length)))"; Write-Host "Stopped. No changes made."; exit 1 }
}

Copy-Item $page "$page.bak2" -Force
foreach ($p in $pairs) { $html = $html.Replace($p[0], $p[1]) }
[IO.File]::WriteAllText($page, $html, $utf8)
Write-Host "Done. 5 changes applied. Backup saved as teachos.html.bak2"
