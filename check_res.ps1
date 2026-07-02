Add-Type -AssemblyName System.Drawing
Get-ChildItem public\banners\* | ForEach-Object {
    if ($_.Extension -match "\.(jpg|jpeg|png|gif)$") {
        $img = [System.Drawing.Image]::FromFile($_.FullName)
        Write-Host "$($_.Name): $($img.Width) x $($img.Height)"
        $img.Dispose()
    }
}
