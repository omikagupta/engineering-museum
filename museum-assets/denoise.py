"""Offline denoise original Blender path using Intel Open Image Denoise 2.3.3.
Usage: OIDN=/path/to/oidnDenoise python museum-assets/denoise.py
Requires Pillow, NumPy and the separately installed OIDN CLI (Apache-2.0)."""
import os, glob, subprocess, pathlib, tempfile, concurrent.futures
import numpy as np
from PIL import Image
OIDN=os.environ['OIDN']; src=pathlib.Path('/tmp/museum-frames'); out=pathlib.Path('/tmp/museum-denoised');out.mkdir(exist_ok=True)
def denoise(source,dest):
 img=np.asarray(Image.open(source).convert('RGB'),dtype=np.float32)/255; h,w=img.shape[:2]
 with tempfile.TemporaryDirectory() as d:
  p=d+'/in.pfm';q=d+'/out.pfm';
  with open(p,'wb') as f:f.write(f'PF\n{w} {h}\n-1.0\n'.encode());f.write(np.flipud(img).astype('<f4').tobytes())
  subprocess.run([OIDN,'-d','cpu','--ldr',p,'--srgb','-q','high','--threads','2','--affinity','0','-o',q],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
  with open(q,'rb') as f:f.readline();f.readline();f.readline();a=np.frombuffer(f.read(),dtype='<f4').reshape(h,w,3)
  im=Image.fromarray((np.flipud(a).clip(0,1)*255+.5).astype('uint8'))
  if str(dest).endswith('.webp'):im.save(dest,quality=90,method=5)
  else:im.save(dest)
  print(dest,flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
 jobs=[pool.submit(denoise,p,out/p.name) for p in sorted(src.glob('frame-*.png'))]
 jobs += [pool.submit(denoise,p,p.with_suffix('.webp')) for p in pathlib.Path('public/museum').glob('*.png')]
 for j in jobs:j.result()
