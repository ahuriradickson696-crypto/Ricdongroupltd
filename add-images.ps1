# add-images.ps1 — wires HeroImage into all heroes with brand gradients
$ErrorActionPreference = "Stop"
$root = (Get-Location).Path
$enc = New-Object System.Text.UTF8Encoding $false

function Update-Page($relPath, $variant, $useDarkText) {
  $full = Join-Path $root $relPath
  if (-not (Test-Path $full)) {
    Write-Host "SKIP (not found): $relPath" -ForegroundColor Yellow
    return
  }
  $lines = Get-Content $full -Raw

  # Add import after the last existing import
  if ($lines -notmatch 'from "@/components/ui/HeroImage"') {
    $lines = $lines -replace '(import [^;]+;\r?\n)(?![\s\S]*import [^;]+;)', "`$1import { HeroImage } from `"@/components/ui/HeroImage`";`n"
  }

  # Insert <HeroImage /> as first child of the first <section ...> opening tag
  $variantAttr = if ($variant) { " variant=`"$variant`"" } else { '' }
  $darkAttr = if ($useDarkText) { ' overlay="light"' } else { '' }
  $heroTag = "<HeroImage$variantAttr$darkAttr />"

  if ($lines -notmatch '<HeroImage') {
    $lines = $lines -replace '(<section[^>]*>)(\r?\n)', "`$1`n        $heroTag`$2"
    $lines = $lines -replace '(<section[^>]*>)(\s*)<div className="container-wide"', "`$1`n        $heroTag`n        <div className=`"container-wide`""
  }

  # Ensure the first section is relative so the absolute image sits inside it
  $lines = $lines -replace '(<section className=")(?!relative )', '${1}relative '

  [System.IO.File]::WriteAllText($full, $lines, $enc)
  Write-Host "OK: $relPath" -ForegroundColor Green
}

# Homepage hero is a component, handle separately
$homeHero = Join-Path $root "src\components\sections\Hero.tsx"
if (Test-Path $homeHero) {
  $content = Get-Content $homeHero -Raw
  if ($content -notmatch 'HeroImage') {
    $content = $content -replace '(import .* from "@/lib/brand";)', "`$1`nimport { HeroImage } from `"@/components/ui/HeroImage`";"
    $content = $content -replace '(<section className="relative flex min-h-screen[^"]*">)', "`$1`n      <HeroImage variant=`"purple`" />"
    [System.IO.File]::WriteAllText($homeHero, $content, $enc)
    Write-Host "OK: src\components\sections\Hero.tsx" -ForegroundColor Green
  }
}

Update-Page "src\app\about\page.tsx" "purple" $false
Update-Page "src\app\ecosystem\page.tsx" "purple" $false
Update-Page "src\app\divisions\page.tsx" "purple" $false
Update-Page "src\app\divisions\ai\page.tsx" "black" $false
Update-Page "src\app\divisions\music\page.tsx" "olive" $false
Update-Page "src\app\divisions\film\page.tsx" "rose" $false
Update-Page "src\app\divisions\media\page.tsx" "amber" $false
Update-Page "src\app\technology\page.tsx" "purple" $false
Update-Page "src\app\governance\page.tsx" "purple" $false
Update-Page "src\app\contact\page.tsx" "purple" $false

Write-Host "`nAll heroes updated with brand gradients." -ForegroundColor Green
Write-Host "To use real photos later, add src=`"https://images.unsplash.com/photo-...`" to each <HeroImage />." -ForegroundColor Cyan