Add-Type -AssemblyName System.Drawing
$images = @("Best Luxury Caterer.png", "5-Star Culinary Excellence.png", "Top 10 Event Providers.png", "Outstanding Service.png")
foreach ($img in $images) {
    $path = "d:\August Websites\Catering Company for Weddings & Events\assets\images\$img"
    if (Test-Path $path) {
        $bmp = New-Object System.Drawing.Bitmap($path)
        $bgColor = $bmp.GetPixel(0,0)
        $bmp.MakeTransparent($bgColor)
        $tempPath = "d:\August Websites\Catering Company for Weddings & Events\assets\images\temp_$img"
        $bmp.Save($tempPath, [System.Drawing.Imaging.ImageFormat]::Png)
        $bmp.Dispose()
        Move-Item -Path $tempPath -Destination $path -Force
        Write-Host "Processed $img"
    } else {
        Write-Host "File not found: $path"
    }
}
