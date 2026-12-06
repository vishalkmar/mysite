param([ValidateSet('female', 'male', 'all')][string]$Gender = 'all')
$ErrorActionPreference = 'Stop'
# Bundle both voices so visitor devices cannot fall back to the wrong gender.
$guideRoot = Split-Path -Parent $PSScriptRoot
$guideVoice = New-Object -ComObject SAPI.SpVoice
$guideVoice.Rate = -1
$guideLines = Get-Content (Join-Path $guideRoot 'src/cave/narration.json') -Raw | ConvertFrom-Json
foreach ($guideGender in @('female', 'male')) {
  if ($Gender -ne 'all' -and $Gender -ne $guideGender) { continue }
  $guideVoiceName = if ($guideGender -eq 'male') { 'David' } else { 'Zira' }
  $guideToken = @($guideVoice.GetVoices() | Where-Object { $_.GetDescription() -match $guideVoiceName })[0]
  if ($null -eq $guideToken) { throw "Required $guideGender voice ($guideVoiceName) is not installed" }
  $guideVoice.Voice = $guideToken
  $guideOutput = Join-Path $guideRoot 'public/cave/audio'
  if ($guideGender -eq 'male') { $guideOutput = Join-Path $guideOutput 'male' }
  [void](New-Item -ItemType Directory -Force -Path $guideOutput)
  for ($guideIndex = 0; $guideIndex -lt $guideLines.Count; $guideIndex++) {
    # SAPI locks its output while speaking. Publish only the finished file so
    # Vite's Windows watcher cannot open a locked/incomplete recording.
    $guideTemporaryAudio = [System.IO.Path]::GetTempFileName()
    try {
      $guideStream = New-Object -ComObject SAPI.SpFileStream
      $guideStream.Format.Type = 22
      $guideStream.Open($guideTemporaryAudio, 3, $false)
      try {
        $guideVoice.AudioOutputStream = $guideStream
        [void]$guideVoice.Speak($guideLines[$guideIndex])
      } finally { $guideStream.Close() }
      Move-Item -LiteralPath $guideTemporaryAudio -Destination (Join-Path $guideOutput "stage-$guideIndex.wav") -Force
    } finally {
      if (Test-Path -LiteralPath $guideTemporaryAudio) { Remove-Item -LiteralPath $guideTemporaryAudio }
    }
  }
  Write-Output "Created seven $guideGender narration recordings using $guideVoiceName."
}
