$files = @(
  'src/components/Contact.tsx',
  'src/components/Footer.tsx',
  'src/components/LogoScroll.tsx',
  'src/components/Philosophy.tsx',
  'src/components/Showreel.tsx',
  'src/components/Stats.tsx',
  'src/components/SubPageTemplate.tsx',
  'src/pages/AwardsPage.tsx',
  'src/pages/BlogPage.tsx',
  'src/pages/BlogPostPage.tsx',
  'src/pages/ContactMediaPage.tsx',
  'src/pages/GreatPlacePage.tsx',
  'src/pages/HRServicesPage.tsx',
  'src/pages/MediaPage.tsx',
  'src/pages/MetaversePage.tsx',
  'src/pages/ServicesOverviewPage.tsx',
  'src/pages/SolutionsPage.tsx'
)

foreach ($f in $files) {
  if (Test-Path $f) {
    $content = Get-Content $f -Raw
    $updated = $content -replace "import \{ ScrollTrigger \} from 'gsap/ScrollTrigger';\r?\n", ''
    $updated = $updated -replace "import \{ ScrollTrigger \} from `"gsap/ScrollTrigger`";\r?\n", ''
    Set-Content $f $updated -NoNewline
    Write-Host "Fixed: $f"
  } else {
    Write-Host "Not found: $f"
  }
}

# Fix Navigation.tsx separately (remove unused gsap import)
$navFile = 'src/components/Navigation.tsx'
if (Test-Path $navFile) {
  $content = Get-Content $navFile -Raw
  $updated = $content -replace "import gsap from 'gsap';\r?\n", ''
  Set-Content $navFile $updated -NoNewline
  Write-Host "Fixed: $navFile"
}

# Fix SearchJobsPage.tsx - remove unused Job type import
$jobsFile = 'src/pages/SearchJobsPage.tsx'
if (Test-Path $jobsFile) {
  $content = Get-Content $jobsFile -Raw
  $updated = $content -replace "import \{ type Job, seedJobs \}", 'import { seedJobs }'
  Set-Content $jobsFile $updated -NoNewline
  Write-Host "Fixed: $jobsFile"
}

Write-Host "All done."
