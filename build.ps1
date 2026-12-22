$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
$sdk=if($env:ANDROID_HOME){$env:ANDROID_HOME}else{"$HOME\AppData\Local\Android\Sdk"}
$env:JAVA_HOME=if($env:JAVA_HOME){$env:JAVA_HOME}else{'D:\Android Studio\jbr'}
$env:PATH="$env:JAVA_HOME\bin;$sdk\build-tools\36.0.0;$env:PATH"
$jar="$sdk\platforms\android-35\android.jar"
function CheckBuild { if($LASTEXITCODE -ne 0){ throw "Build failed $LASTEXITCODE" } }
New-Item -ItemType Directory -Force out/classes | Out-Null
aapt2.exe compile --dir android/res -o out/res.zip
CheckBuild
aapt2.exe link -o out/base.apk -I $jar --manifest android/AndroidManifest.xml -A web out/res.zip
CheckBuild
javac.exe --release 8 -classpath $jar -d out/classes android/src/MainActivity.java
CheckBuild
jar.exe cf out/classes.jar -C out/classes .
CheckBuild
d8.bat --lib $jar --min-api 26 --output out out/classes.jar
CheckBuild
jar.exe uf out/base.apk -C out classes.dex
CheckBuild
zipalign.exe -f 4 out/base.apk out/aligned.apk
CheckBuild
if(!(Test-Path out/test.jks)){
 keytool.exe -genkeypair -keystore out/test.jks -alias preview -storepass android -keypass android -keyalg RSA -validity 3650 -dname "CN=PlayVora Test"
 CheckBuild
}
apksigner.bat sign --ks out/test.jks --ks-pass pass:android --out PlayVora.apk out/aligned.apk
CheckBuild
apksigner.bat verify --verbose PlayVora.apk
CheckBuild
