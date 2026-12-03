"""Build a staging ZIP for extraction in the cPanel home directory."""
from pathlib import Path
import hashlib,json,secrets,shutil,zipfile
root=Path(__file__).resolve().parents[1]
release=root.parent/'LIVE-AUDIT-STAGING'
release.mkdir(exist_ok=True)
private_name='wsi-plus-live-staging-private'
site_name='plus-live-staging'
payload=release/'upload';payload.mkdir(exist_ok=True)
site=payload/'public_html'/site_name
private=payload/private_name
if site.exists():shutil.rmtree(site)
if private.exists():shutil.rmtree(private)
shutil.copytree(root/'dist',site)
# The former fixed report is not a fallback or part of the live deployment.
(site/'auditreport.pdf').unlink(missing_ok=True)
shutil.copytree(root/'server',private,ignore=shutil.ignore_patterns('config.php','data','*.log'))
if not (private/'vendor/dompdf/autoload.inc.php').exists():raise RuntimeError('Run scripts/install-pdf-dependency.py first')
config=release/'private-config.php'
if not config.exists():config.write_text("<?php return ['secret'=>'"+secrets.token_hex(32)+"','admin_key'=>'"+secrets.token_hex(32)+"','google_key'=>'','storage'=>__DIR__.'/data','max_active'=>3,'max_per_ip_hour'=>30];\n");config.chmod(0o600)
shutil.copyfile(config,private/'config.php')
wrapper=site/'api/index.php';wrapper.write_text(wrapper.read_text().replace("'/wsi-plus-private'","'/"+private_name+"'"))
files=sorted(p for p in payload.rglob('*')if p.is_file())
manifest={str(p.relative_to(payload)):hashlib.sha256(p.read_bytes()).hexdigest()for p in files}
(release/'MANIFEST.json').write_text(json.dumps(manifest,indent=2)+'\n')
with zipfile.ZipFile(release/'WSI-Plus-Live-Staging.zip','w',zipfile.ZIP_DEFLATED)as z:
 for p in files:z.write(p,p.relative_to(payload))
with zipfile.ZipFile(release/'WSI-Plus-Live-Staging.zip')as z:
 for name,digest in manifest.items():assert hashlib.sha256(z.read(name)).hexdigest()==digest
print('Verified',len(files),'files:',release/'WSI-Plus-Live-Staging.zip')
