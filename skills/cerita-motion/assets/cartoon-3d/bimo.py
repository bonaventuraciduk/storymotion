"""Bimo dan Bola. Run with Blender 4.5 in a fresh background session."""
import bpy as b
import math as m
from pathlib import Path
import sys
from mathutils import Vector

if not b.app.background:
    raise RuntimeError("Run with blender -b --factory-startup")
args = sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
out = Path(args[0] if args else "bimo").resolve()
out.mkdir(parents=True, exist_ok=False)
b.ops.wm.read_factory_settings(use_empty=True)
scene = b.context.scene
scene.render.engine = "BLENDER_WORKBENCH"
sh = scene.display.shading
sh.light = 'STUDIO'
sh.studio_light = 'paint.sl'
sh.color_type = 'OBJECT'
sh.show_specular_highlight = True
sh.show_cavity = True
sh.cavity_type = 'WORLD'
sh.curvature_ridge_factor = 0.35
sh.cavity_valley_factor = 1.25
scene.display.matcap_ssao_distance = .22
scene.display.render_aa = '5'
scene.view_settings.view_transform = 'Standard'
scene.render.fps = 24
scene.render.resolution_x, scene.render.resolution_y = 1080,1920
scene.render.resolution_percentage = int(args[1]) if len(args)>1 else 50
scene.render.image_settings.file_format = 'PNG'
scene.frame_start,scene.frame_end = 1,72
scene.render.filepath = '//frame_'
navy,white,ink,orange,coral = '193357','fff4dc','101427','ffa82f','fc5650'
def color(h):
    return (*[(int(h[i:i+2],16)/255)**2.2 for i in (0,2,4)],1)
def obj(name, pos, size=None, tint=None, parent=None):
    if size is None:
        b.ops.object.empty_add(type='PLAIN_AXES')
    else:
        b.ops.mesh.primitive_uv_sphere_add(segments=36,ring_count=24)
        b.ops.object.shade_smooth()
    ob=b.context.object
    ob.name=name
    ob.parent=parent
    ob.location=pos
    if size:
        ob.scale=size
        ob.color=color(tint)
    return ob

# A tiny seaside set. All coordinates in metres, Z up.
b.ops.object.camera_add(location=(1.35,-14,4.4))
cam=scene.camera=b.context.object
cam.rotation_euler=(Vector((0,0,2.07))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO'
cam.data.ortho_scale=5.26
def panel(name,pos,scale,col):
    b.ops.mesh.primitive_cube_add(location=pos)
    o=b.context.object
    o.name=name
    o.scale=scale
    o.color=color(col)
panel('Langit',(0,7,4),(15,.3,10),'94dded')
panel('Pantai',(0,0,-.31),(15,10,.3),'ffd887')
panel('Ombak',(0,5,.0),(10,2.5,.028),'56c7cd')
for x,z,r in [(-1.58,2.54,.49),(.92,1.96,.38),(-.09,3.85,.29)]:
    for i in range(-1,2):
        obj('Awan',(x+.79*r*i,5,z-.19*r*abs(i)),(r,.35,r*(.55 if i else .92)),white)
for i in range(12):
    obj('Riak',(-2.6+i*.38,3+.72*m.sin(i*7),.04),(.23,.032,.017),'ceeedd')
for x,y in [(-1.15,.31),(.9,-.91),(-.86,-1.2),(1.08,.83)]:
    obj('Batu',(x,y,.03),(.12,.059,.056),'ef9971')
    obj('Batu',(x+.12,y-.09,.01),(.057,.047,.031),'fff2b9')
shadow=obj('Bayang',(0,0,.003),(.8,.5,.014),'d49665')
root=obj('Bimo',(0,0,0))
torso=obj('Tubuh',(0,0,.83),(.7,.55,.77),navy,root)
obj('Perut',(0,-.22,.79),(.581,.42,.665),white,root)
head=obj('Kepala',(0,0,1.63),parent=root)
obj('Bulu',(0,0,0),(.835,.668,.735),navy,head)
eyes=[]; arms=[]
for d in [-1,1]:
    obj('Pipi',(d*.285,-.396,-.051),(.427,.31,.472),white,head)
    obj('Merona',(d*.472,-.657,-.145),(.112,.035,.067),'ff9282',head)
    pupil=obj('Mata',(d*.326,-.698,.047),parent=head)
    eyes.append(pupil)
    obj('Pupil',(0,0,0),(.099,.068,.13),ink,pupil)
    obj('Kilau',(-.021,-.064,.054),(.028,.013,.028),'ffffff',pupil)
    obj('Kaki',(d*.352,-.192,.126),(.284,.384,.126),orange,root)
    pivot=obj('Sendi',(d*.536,0,1.18),parent=root)
    arms.append(pivot)
    obj('Sirip',(0,0,-.317),(.154,.247,.455),navy,pivot)
obj('Paruh',(0,-.715,-.107),(.174,.192,.092),orange,head)
obj('Paruh bawah',(0,-.694,-.197),(.125,.134,.054),'f57724',head)
obj('Syal',(0,0,1.155),(.693,.59,.162),coral,root)
obj('Simpul',(-.511,-.389,1.105),(.175,.15,.16),'cf2639',root)
obj('Ujung syal',(-.526,-.43,.878),(.126,.09,.248),coral,root).rotation_euler.y=.26
obj('Topi',(0,.019,.528),(.636,.561,.328),'feaa25',head)
obj('Pinggir',(0,.008,.426),(.72,.604,.107),'ff772e',head)
obj('Kancing',(0,.014,.86),(.115,.115,.079),coral,head)
ball=obj('Bola',(0,0,3.6))
obj('Bola utama',(0,0,0),(.313,)*3,'fa4265',ball)
obj('Sabuk',(0,0,0),(.318,.318,.117),white,ball)
obj('Polkadot',(0,-.309,0),(.091,.019,.091),'ffc527',ball)
def key(o,*channels):
    for prop in channels:
        o.keyframe_insert(data_path=prop)
def pulse(t,c,w):
    return m.exp(-((t-c)/w)**2)
# Three falling arcs, one increasingly startled bird. Frame 73 is the loop witness.
for f in range(73):
    scene.frame_set(f+1)
    u=f%24-12
    strength=[.68,.86,1.22, .68][f//24]
    squash=(pulse(u,1,2.15)-.35*pulse(u,5,2.5))*strength
    swing=m.sin(f*m.tau/72)
    root.scale=(1+.054*squash,1+.041*squash,1-.123*squash)
    head.rotation_euler=(.066+.125*squash,-.053*swing,.1+.14*swing)
    for i,d in enumerate([-1,1]):
        eyes[i].scale.z=1-.956*pulse(u,.65,1.21)
        eyes[i].location.z=.08-.041*squash+.026*m.cos(f*m.tau/24)
        arms[i].rotation_euler.y=-d*(.41+strength*1.04*pulse(u,3,4.35)+.08*m.sin(f*m.tau/24))
        key(eyes[i],'scale','location')
        key(arms[i],'rotation_euler')
    flight=1-((12-abs(u))/12)**2
    hat_z=(1.63+.939*m.cos(head.rotation_euler.x))*root.scale.z
    ball.location=(.46*m.sin(f*m.pi/12)-.045*swing,-.11,hat_z+.313+1.09*flight-.05*pulse(u,0,1.2))
    ball.rotation_euler.y=f*m.tau/24
    ball.scale=(1+.1*pulse(u,0,1.2),1,1-.16*pulse(u,0,1.2))
    key(ball,'location','rotation_euler','scale')
    key(root,'scale')
    key(head,'rotation_euler')
scene.frame_set(1)
b.ops.wm.save_as_mainfile(filepath=str(out/'Bimo.blend'))
if 'still' in args:
    scene.frame_set(14)
    scene.render.filepath=str(out/'still.png')
    b.ops.render.render(write_still=True)
else:
    b.ops.render.render(animation=True)
