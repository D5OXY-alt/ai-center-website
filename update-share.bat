<# :
@echo off
set "SELF=%~f0"
powershell -NoProfile -Command "[Console]::OutputEncoding = [Text.Encoding]::UTF8; iex ([IO.File]::ReadAllText($env:SELF, [Text.Encoding]::UTF8))"
pause
exit /b
#>
# ดับเบิลคลิกไฟล์นี้หลังแก้หัวข้อ share, ชื่อศูนย์, คำโปรย, โลโก้ หรือชื่อบริการ ใน data.js
# Facebook และ LINE ไม่รัน JavaScript จึงอ่าน data.js ไม่ได้ ไฟล์นี้คัดลอกข้อความลง index.html กับ contact.html และวาด images/share.jpg ให้
$ErrorActionPreference = 'Stop'
$root = Split-Path $env:SELF
$index = Join-Path $root 'index.html'
$contact = Join-Path $root 'contact.html'
$id = [guid]::NewGuid() # new names every run, so nothing that already exists is overwritten or deleted
$page = Join-Path $root "share-temp-$id.html"
$work = Join-Path $env:TEMP "share-$id"
$utf8 = New-Object Text.UTF8Encoding $false

# Opens the temporary page in Edge without a window, and returns what Edge printed
function Invoke-Edge($option) {
  $out = Join-Path $work 'out.txt'
  $flags = "--headless=new --disable-gpu --hide-scrollbars --no-first-run --force-prefers-reduced-motion --window-size=1200,630 --virtual-time-budget=9000 --user-data-dir=`"$work\edge`""
  $p = Start-Process $edge "$flags $option $(([uri]$page).AbsoluteUri)" -PassThru -WindowStyle Hidden -RedirectStandardOutput $out -RedirectStandardError "$work\err.txt"
  if (-not $p.WaitForExit(60000)) { $p.Kill(); throw 'Microsoft Edge ไม่ตอบสนอง ลองดับเบิลคลิกใหม่อีกครั้ง' }
  Get-Content $out -Raw -Encoding UTF8 # unlike ReadAllText, works while Edge is still closing the file
}

try {
  $edge = (Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\msedge.exe').'(default)'
  New-Item -ItemType Directory $work | Out-Null
  $html = [IO.File]::ReadAllText($index, $utf8)

  # The site's own first screen, dark, without the menu and buttons
  $style = "<style>.draft-bar,.site-header,.motion-btn,.hero-cue,.hero-actions,.skip-link,.tapes,.section,.site-footer{display:none!important} html{--header-h:0px} html,body{overflow:hidden} .hero,.hero-pin{height:630px!important;min-height:0!important}</style><script>document.documentElement.dataset.theme='dark'</script></head>"
  [IO.File]::WriteAllText($page, $html.Replace('</head>', $style), $utf8)

  $dom = Invoke-Edge '--dump-dom'
  if ($dom -match '>(ไฟล์ data\.js มีจุดที่พิมพ์ผิด[^<]*)<') { throw $Matches[1] }
  if ($dom -notmatch '<html[^>]* data-ready="true"') { throw 'หน้าเว็บทำงานไม่จบ จึงยังไม่ได้บันทึกอะไร ลองเปิดหน้าเว็บดูว่าแสดงผลครบไหม แล้วตรวจข้อมูลที่แก้ล่าสุดใน data.js' } # main.js sets it on its last line

  $tags = @('(<title)[^>]*>([^<]*)(</title>)')
  $tags += 'description', 'og:title', 'og:description', 'og:image' | ForEach-Object { "(<meta (?:name|property)=`"$_`" content=)`"([^`"]*)(`")" }
  $done = @{} # both pages are finished before either is saved
  foreach ($file in $index, $contact) {
    $html = [IO.File]::ReadAllText($file, $utf8)
    $own = [regex]::Match($html, '<title data-th-page="([^"]+)"').Groups[1].Value # contact.html puts its own name first
    foreach ($tag in $tags) {
      $new = [regex]::Match($dom, $tag).Groups[2]
      $old = [regex]::Match($html, $tag).Groups[2]
      if (-not $new.Success -or -not $old.Success) { throw "ไม่พบบรรทัดนี้ใน $(Split-Path $file -Leaf): $tag" }
      $value = if ($own -and $tag -match 'title') { "$own | $($new.Value)" } else { $new.Value }
      $html = $html.Remove($old.Index, $old.Length).Insert($old.Index, $value)
    }
    $done[$file] = $html
  }
  $image = $new.Value # og:image is the last tag

  if ($image -match '(^|/)images/share\.jpg$') {
    Invoke-Edge "--screenshot=`"$work\share.png`"" | Out-Null
    Add-Type -AssemblyName System.Drawing
    $picture = [Drawing.Image]::FromFile("$work\share.png")
    $jpeg = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
    $quality = New-Object Drawing.Imaging.EncoderParameters 1
    $quality.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality, [long]88)
    $picture.Save("$root\images\share.jpg", $jpeg, $quality)
    $picture.Dispose()
  }
  foreach ($file in $index, $contact) { [IO.File]::WriteAllText($file, $done[$file], $utf8) }

  Write-Host "เสร็จแล้ว: ข้อความและรูปตอนแชร์ลิงก์ตรงกับ data.js แล้ว`nรูปที่ใช้: $image"
  if ($image -notmatch '^https?:') { Write-Host 'หมายเหตุ: ยังไม่ได้ใส่ url ในหัวข้อ share รูปจะยังไม่ขึ้นบน Facebook และ LINE' }
} catch {
  Write-Host "ยังไม่สำเร็จ: $($_.Exception.Message)"
} finally {
  Remove-Item $page -ErrorAction SilentlyContinue
  Start-Sleep 1 # Edge lets go of its files a moment after it closes
  Remove-Item $work -Recurse -Force -ErrorAction SilentlyContinue
}
