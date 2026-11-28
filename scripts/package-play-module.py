"""Repackage AAPT2 protobuf APK as a bundletool base module (no signing keys)."""
import sys
import zipfile

with zipfile.ZipFile(sys.argv[1]) as source, zipfile.ZipFile(sys.argv[2], 'w', zipfile.ZIP_DEFLATED) as target:
    for item in source.infolist():
        name = item.filename
        if item.is_dir() or name.startswith('META-INF/'):
            continue
        if name == 'AndroidManifest.xml':
            dest = 'manifest/AndroidManifest.xml'
        elif name.startswith('classes') and name.endswith('.dex'):
            dest = 'dex/' + name
        elif name == 'resources.pb' or name.startswith(('res/', 'assets/', 'lib/')):
            dest = name
        else:
            dest = 'root/' + name
        target.writestr(dest, source.read(name))
