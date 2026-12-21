$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)
$publicationGit = Join-Path (Get-Location) '.git-publication-sha256'
if (-not (Test-Path -LiteralPath $publicationGit)) {
  git init --bare --object-format=sha256 $publicationGit
  if ($LASTEXITCODE -ne 0) { throw 'Publication repository initialization failed' }
  git --git-dir=.git-publication-sha256 remote add origin https://github.com/elhisse-CLPrepas/atelier-seance-26-ln-ia.git
}
# Native pipeline preserves binary Git objects, including PDF, ZIP and images.
cmd.exe /d /c "git fast-export main | git --git-dir=.git-publication-sha256 fast-import --quiet"
if ($LASTEXITCODE -ne 0) { throw 'Git history conversion failed' }
git --git-dir=.git-publication-sha256 fsck --no-dangling
if ($LASTEXITCODE -ne 0) { throw 'Publication repository integrity check failed' }
git --git-dir=.git-publication-sha256 push -u origin main
if ($LASTEXITCODE -ne 0) { throw 'GitHub push failed' }
