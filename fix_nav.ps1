$files = Get-ChildItem -Path . -Filter *.html

$regexDesktop = '(?s)<li class="nav-item d-flex align-items-center ms-lg-3 gap-2 mt-3 mt-lg-0">(.*?)</li>\s*</ul>\s*<div class="d-flex align-items-center gap-3">'

$count = 0

foreach ($file in $files) {
    $content = [System.IO.File]::ReadAllText($file.FullName)
    
    if ($content -match $regexDesktop) {
        $replacement = '</ul>
                <div class="d-flex align-items-center gap-3">
                    <div class="d-flex align-items-center gap-2">
$1                    </div>'
        
        $content = [regex]::Replace($content, $regexDesktop, $replacement)
        
        # write with UTF8 without BOM
        $utf8NoBom = New-Object System.Text.UTF8Encoding $False
        [System.IO.File]::WriteAllText($file.FullName, $content, $utf8NoBom)
        
        Write-Host "Updated $($file.Name)"
        $count++
    }
}
Write-Host "Total files updated: $count"
