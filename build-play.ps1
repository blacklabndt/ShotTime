param([string]$JavaHome=[Environment]::GetEnvironmentVariable('JAVA_HOME','Machine'))
$ErrorActionPreference='Stop'
function Run([string]$Tool,[string[]]$Arguments){ & $Tool @Arguments; if($LASTEXITCODE -ne 0){throw "$Tool failed"} }
Push-Location $PSScriptRoot
try {
    if(-not $JavaHome){throw 'JDK 21 is required'}
    $java=Join-Path $JavaHome 'bin/java.exe'
    $aapt='build/play-tools/aapt2/aapt2.exe'
    $bundletool='build/play-tools/bundletool.jar'
    if(!(Test-Path $aapt) -or !(Test-Path $bundletool)){throw 'Install official Maven AAPT2 and google/bundletool under build/play-tools first.'}
    & ./build-review.ps1 -JavaHome $JavaHome -ApplicationId 'com.blacklabndt.rthandbook.apk'
    if(!$?){throw 'APK compilation failed'}
    $stage=Join-Path $PSScriptRoot ('build/play-'+[Guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory $stage | Out-Null
    Run $aapt @('convert','--output-format','proto','-o',"$stage/proto.apk",'dist/ShotTime-review-unsigned.apk')
    Run 'python' @('scripts/package-play-module.py',"$stage/proto.apk","$stage/base.zip")
    [xml]$manifest=Get-Content AndroidManifest.xml
    $version=$manifest.manifest.GetAttribute('versionName','http://schemas.android.com/apk/res/android')
    $out="dist/RT-Handbook-v$version-play.aab"
    if(Test-Path $out){throw "Preserve existing artifact before rebuilding: $out"}
    Run $java @('-jar',$bundletool,'build-bundle',"--modules=$stage/base.zip","--output=$out")
    Run $java @('-jar',$bundletool,'validate',"--bundle=$out")
    Write-Output "Unsigned app bundle: $out"
} finally {Pop-Location}
