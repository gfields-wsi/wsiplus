"""Install the pinned official Dompdf distribution for packaging (not on the web server)."""
from pathlib import Path
import hashlib,io,urllib.request,zipfile
url='https://github.com/dompdf/dompdf/releases/download/v3.1.6/dompdf-3.1.6.zip'
expected='05df8ee4907325ed2e09a139de9784325f761b43a049297155499270163ac94d'
data=urllib.request.urlopen(url,timeout=60).read()
if hashlib.sha256(data).hexdigest()!=expected:raise RuntimeError('Dompdf checksum mismatch')
target=Path(__file__).resolve().parents[1]/'server/vendor';target.mkdir(parents=True,exist_ok=True)
with zipfile.ZipFile(io.BytesIO(data))as z:
 for name in z.namelist():
  if '..' in Path(name).parts or Path(name).is_absolute():raise RuntimeError('Unsafe dependency path')
 z.extractall(target)
print('Installed Dompdf 3.1.6 and packaged dependencies; licenses retained.')
