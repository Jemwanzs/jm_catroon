param(
    [Parameter(Mandatory = $true)][string]$ManifestPath
)

Add-Type -AssemblyName System.Speech

$entries = Get-Content -Raw -Path $ManifestPath | ConvertFrom-Json
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer

foreach ($entry in $entries) {
    $dir = Split-Path -Parent $entry.outFile
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
    Write-Host "Synthesizing $($entry.id) -> $($entry.outFile)"
    $synth.SetOutputToWaveFile($entry.outFile)
    $synth.SpeakSsml($entry.ssml)
}

$synth.SetOutputToNull()
$synth.Dispose()
