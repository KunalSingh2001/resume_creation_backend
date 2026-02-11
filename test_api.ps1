try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/api/templates" -Method Get -ErrorAction Stop
    $response.Content
} catch {
    Write-Host "Error: $($_.Exception.Message)"
    if ($_.Exception.Response) {
        $stream = $_.Exception.Response.GetResponseStream()
        $reader = New-Object System.IO.StreamReader($stream)
        $body = $reader.ReadToEnd()
        Write-Host "Response Body: $body"
    } else {
        Write-Host "No response body."
    }
}
