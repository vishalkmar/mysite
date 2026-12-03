$ErrorActionPreference = 'Stop'
# Bundle a consistent female voice; visitors need no installed speech voices.
$guideRoot = Split-Path -Parent $PSScriptRoot
$guideVoice = New-Object -ComObject SAPI.SpVoice
$guideVoice.Voice = @($guideVoice.GetVoices() | Where-Object { $_.GetDescription() -match 'Zira' })[0]
$guideVoice.Rate = -1
$guideLines = Get-Content (Join-Path $guideRoot 'src/cave/narration.json') -Raw | ConvertFrom-Json
for ($guideIndex = 0; $guideIndex -lt $guideLines.Count; $guideIndex++) {
  $guideStream = New-Object -ComObject SAPI.SpFileStream
  $guideStream.Format.Type = 22
  $guideStream.Open((Join-Path $guideRoot "public/cave/audio/stage-$guideIndex.wav"), 3, $false)
  try {
    $guideVoice.AudioOutputStream = $guideStream
    [void]$guideVoice.Speak($guideLines[$guideIndex])
  } finally { $guideStream.Close() }
}
Write-Output 'Created seven female narration recordings.'
