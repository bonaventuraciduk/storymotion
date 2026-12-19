"""Install the local skill or build either demo in a new project directory."""
import argparse
import json
import math
import os
from pathlib import Path
import shutil
import struct
import subprocess
import wave

ROOT = Path(__file__).resolve().parents[1]
IGNORE = shutil.ignore_patterns('node_modules', '__pycache__', 'test-*.png', '*.wav', '*.mp4', '*.blend*')
parser = argparse.ArgumentParser()
parser.add_argument('action', choices=['install', 'doctor', 'demo', 'encode'])
parser.add_argument('mode', nargs='?', choices=['watercolor', 'cartoon-3d'])
parser.add_argument('--out', type=Path)
parser.add_argument('--blender', default=os.getenv('BLENDER_BIN', 'blender'))
parser.add_argument('--full', action='store_true', help='Render at 1080p')
args = parser.parse_args()

def tool(name):
    exe = shutil.which(name)
    if not exe:
        raise SystemExit('Tidak ditemukan: '+name)
    return exe

def verify(file, frames):
    data = subprocess.check_output([tool('ffprobe'), '-v','error','-count_frames',
        '-show_entries','stream=codec_type,width,height,nb_read_frames,r_frame_rate,duration',
        '-of','json',str(file)])
    streams = json.loads(data)['streams']
    print(streams)
    video = next(s for s in streams if s['codec_type']=='video')
    if (int(video['nb_read_frames']) != frames or video['r_frame_rate'] != '24/1'
            or not any(s['codec_type']=='audio' for s in streams)
            or any(abs(float(s['duration']) - frames/24) > .045 for s in streams)):
        raise SystemExit('Periksa durasi, suara dan jumlah frame.')
    print(file)

def encode(folder):
    output = folder/'Bimo.mp4'
    sound = folder/'bounce.wav'
    if output.exists() or sound.exists():
        raise SystemExit('Gunakan folder baru untuk hasil render.')
    rate = 48000
    with wave.open(str(sound),'wb') as wav:
        wav.setparams((1,2,rate,0,'NONE',''))
        pcm = bytearray()
        for i in range(rate*3):
            sec = i/rate
            t = sec%1-.5
            level = 0
            if 0<t<.4:
                f = [180,226,270][int(sec)]
                phase = math.tau*f*(t+.041*(1-math.exp(-26*t)))
                level = (math.sin(phase)+.29*math.sin(2.02*phase))*math.exp(-14*t)*min(1,t*480, (.4-t)*120)
            pcm.extend(struct.pack('<h',round(17800*level)))
        wav.writeframes(pcm)
    subprocess.run([tool('ffmpeg'),'-n','-loglevel','error','-framerate','24','-start_number','1',
        '-i',str(folder/'frame_%04d.png'),'-i',str(sound),'-c:v','libx264','-crf','17',
        '-pix_fmt','yuv420p','-movflags','+faststart','-c:a','aac',str(output)],check=True)
    verify(output,72)

if args.action=='install':
    dest = (args.out or Path.cwd()).resolve()/'.agents'/'skills'/'cerita-motion'
    if dest.exists() or ROOT in dest.parents:
        parser.error('Pilih folder proyek lain tanpa instalasi lama.')
    shutil.copytree(ROOT, dest, ignore=IGNORE)
    print(dest)
else:
    if not args.mode or args.action=='encode' and args.mode!='cartoon-3d':
        parser.error('Gunakan mode watercolor atau cartoon-3d. Encode khusus cartoon-3d.')
    paint = args.mode=='watercolor'
    needed = ['ffmpeg','ffprobe'] + ([] if args.action=='encode' else (['node','npm'] if paint else [args.blender]))
    for name in needed:
        print(name, tool(name))
    if args.action=='doctor':
        raise SystemExit(0)
    if not args.out:
        parser.error('Tentukan folder dengan --out')
    folder = args.out.resolve()
    if args.action=='encode':
        encode(folder)
    else:
        if folder.exists() or ROOT in folder.parents:
            parser.error('Gunakan folder baru di luar skill.')
        shutil.copytree(ROOT/'assets'/args.mode, folder, ignore=IGNORE)
        if paint:
            subprocess.run([tool('npm'),'ci','--ignore-scripts','--no-fund','--no-audit'],cwd=folder,check=True)
            subprocess.run([tool('node'),'music.js'],cwd=folder,check=True)
            subprocess.run([tool('node'),'piko.js','1920' if args.full else '1280','movie'],cwd=folder,check=True)
            verify(folder/('Piko-1080p.mp4' if args.full else 'Piko-720p.mp4'),240)
        else:
            subprocess.run([tool(args.blender),'-b','--factory-startup','--python-exit-code','1',
                '-P','bimo.py','--','render','100' if args.full else '50'],cwd=folder,check=True)
            encode(folder/'render')
