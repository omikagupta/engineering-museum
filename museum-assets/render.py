import bpy, math, random, os, sys
from mathutils import Vector
from math import pi
random.seed(42)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.render.engine='CYCLES'; scene.cycles.samples=32; scene.cycles.use_denoising=False; scene.cycles.max_bounces=5; scene.cycles.diffuse_bounces=3; scene.cycles.glossy_bounces=2
scene.render.resolution_x=960; scene.render.resolution_y=540; scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'; scene.render.film_transparent=False
scene.world.color=(.22,.22,.22)
scene.view_settings.view_transform='AgX'; scene.view_settings.look='AgX - Medium High Contrast'; scene.view_settings.exposure=.55

def material(name,col,rough=.7,noise=None,scale=7,bump=.08):
 m=bpy.data.materials.new(name);m.diffuse_color=(*col,1);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;p=n.get('Principled BSDF');p.inputs['Base Color'].default_value=(*col,1);p.inputs['Roughness'].default_value=rough
 if noise:
  t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=scale;t.inputs['Detail'].default_value=3
  r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.16;r.color_ramp.elements[0].color=(*noise,1);r.color_ramp.elements[1].position=.84;r.color_ramp.elements[1].color=(*col,1);l.new(t.outputs['Fac'],r.inputs[0]);l.new(r.outputs[0],p.inputs['Base Color'])
  b=n.new('ShaderNodeBump');b.inputs['Strength'].default_value=bump;b.inputs['Distance'].default_value=.035;l.new(t.outputs['Fac'],b.inputs['Height']);l.new(b.outputs[0],p.inputs['Normal'])
 return m
plaster=material('Ivory lime plaster',(.78,.74,.65),.91,(.66,.62,.54),15,.12)
trim=material('Painted limestone',(.82,.78,.69),.84,(.69,.65,.56),28,.07)
ceiling=material('Ceiling',(.86,.83,.75),.94)
sage=material('Muted gallery sage',(.51,.54,.43),.88,(.43,.46,.36),12,.07)
dark=material('Aged bronze',(.22,.15,.075),.49,(.11,.075,.038),25,.07)
paper=material('Archival cotton paper',(.88,.84,.73),.95,(.77,.74,.65),55,.04)
ink=material('Printing ink',(.065,.075,.055),.85)
accent=material('Olive pigment',(.21,.28,.16),.85)
wood=[]
for i in range(10):
 v=random.uniform(.79,1.08);m=material('Oak '+str(i),(.48*v,.31*v,.16*v),.52,(.31*v,.18*v,.085*v),5,.12);n=m.node_tree.nodes;l=m.node_tree.links;t=next(x for x in n if x.type=='TEX_NOISE');tc=n.new('ShaderNodeTexCoord');mapping=n.new('ShaderNodeVectorMath');mapping.operation='MULTIPLY';mapping.inputs[1].default_value=(3,75,3);l.new(tc.outputs['Generated'],mapping.inputs[0]);l.new(mapping.outputs[0],t.inputs['Vector']);wood.append(m)

def cube(name,loc,scale,mat,bevel=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=scale;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(mat)
 if bevel:
  mod=o.modifiers.new('Soft edges','BEVEL');mod.width=bevel;mod.segments=2;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
 return o

def txt(body,loc,size,mat=ink,align='LEFT',font=None):
 cu=bpy.data.curves.new('Lettering','FONT');cu.body=body;cu.size=size;cu.align_x=align;cu.space_line=1.18;cu.extrude=.001
 if font:cu.font=font
 ob=bpy.data.objects.new(body[:24],cu);bpy.context.collection.objects.link(ob);ob.location=loc;ob.rotation_euler=(pi/2,0,0);cu.materials.append(mat);return ob
fontpath='/usr/share/fonts/truetype/liberation2/LiberationSerif-Regular.ttf'
if not os.path.exists(fontpath):fontpath='/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf'
serif=bpy.data.fonts.load(fontpath) if os.path.exists(fontpath) else None
# camera faces +Y. Two rooms joined by large portal, side daylight openings.
# 11m gallery width, 18m total length, 5m ceilings.
# Floor actual staggered oak planks, continuous beneath doorway.
cube('Floor underlay',(0,1,-.10),(10.6,19,.16),dark)
for j in range(47):
 y=-8.2+j*.4
 for i in range(7):
  x=-5.4+i*1.7+(j%2)*.85
  a=max(-5.25,x-.85);b=min(5.25,x+.85)
  if b-a>.02:cube('Staggered oak board',((a+b)/2,y,.003),(b-a-.007,.393,.03),random.choice(wood),.004)
# high ceiling and side walls
cube('Ceiling',(0,1,5.35),(10.8,19,.25),ceiling)
cube('Left wall',(-5.4,1,2.65),(.32,19,5.3),plaster)
cube('Back entrance wall',(0,-8.5,2.65),(10.8,.3,5.3),plaster)
cube('Exhibition end wall',(0,10.4,2.65),(10.8,.32,5.3),sage)
# right wall with repeated tall window bays; pale recessed masonry and mullions
for y0,y1 in [(-8.5,-6.5),(-3.7,-1.8),(1,2.8),(5.6,7.3),(9.7,10.5)]:cube('Window pier',(5.4,(y0+y1)/2,2.65),(.4,y1-y0,5.3),plaster)
for y0,y1 in [(-6.5,-3.7),(-1.8,1),(2.8,5.6),(7.3,9.7)]:
 yc=(y0+y1)/2;w=y1-y0
 cube('Window apron',(5.4,yc,.48),(.4,w,.96),trim);cube('Window lintel',(5.4,yc,4.86),(.4,w,.88),plaster)
 cube('Window sill',(5.16,yc,.96),(.8,w+.16,.13),trim,.025)
 for y in (y0+.04,y1-.04,yc):cube('Window muntin',(5.41,y,2.68),(.12,.07,3.44),trim,.01)
 for z in (1.02,2.62,4.38):cube('Window rail',(5.41,yc,z),(.12,w,.07),trim,.01)
 # luminous sky beyond (not glass), large diffused light source
 bpy.ops.object.light_add(type='AREA',location=(5.8,yc,3.0));a=bpy.context.object;a.name='Diffuse skylight';a.data.energy=320;a.data.shape='RECTANGLE';a.data.size=3.5;a.data.size_y=w;a.rotation_euler=(0,pi/2,0)
 # pale outside wall beyond each aperture
 outside=material('Sky white '+str(yc),(.9,.92,.9),1);p=outside.node_tree.nodes.get('Principled BSDF');p.inputs['Emission Color'].default_value=(.72,.79,.86,1);p.inputs['Emission Strength'].default_value=.55
 cube('Soft sky',(6.15,yc,2.7),(.04,w,3.7),outside)
# portal partition at y=0.6; classical straight lintel with cornice, doorway 3.3m
for x in (-3.65,3.65):cube('Portal wall',(x,.5,2.65),(3.5,.62,5.3),plaster)
cube('Portal lintel',(0,.5,4.65),(3.8,.62,1.3),plaster)
for x in (-1.82,1.82):
 cube('Portal pilaster',(x,.1,2.05),(.33,.8,4.1),trim,.045)
 for z,w,h in [(.16,.55,.27),(3.91,.49,.19),(4.13,.62,.17)]:cube('Pilaster molding',(x,.02,z),(w,.94,h),trim,.025)
for z,w,h in [(4.10,4.25,.12),(4.24,4.55,.13),(4.37,4.63,.10)]:cube('Portal entablature',(0,.04,z),(w,.92,h),trim,.02)
# baseboards, crown mouldings left/right and ends
for x in (-5.12,5.12):
 cube('Baseboard',(x,1,.17),(.19,18.7,.31),trim,.025)
 cube('Crown moulding',(x,1,5.08),(.31,18.7,.19),trim,.025)
 cube('Crown bead',(x,1,4.94),(.13,18.7,.06),trim,.012)
for y in (-8.26,10.13):
 cube('End baseboard',(0,y,.17),(10.2,.17,.31),trim,.025);cube('End cornice',(0,y,5.08),(10.2,.3,.19),trim,.02)
# physical entrance wall lettering, faces camera (-Y)
txt('THE ENGINEERING\nMUSEUM',(-4.65,.177,3.02),.22,ink,font=serif)
txt('Omika Gupta',(-4.65,.171,2.48),.35,ink,font=serif)
txt('SELECTED WORKS',(-4.64,.168,2.05),.12,ink)
# exhibition frame, near rear wall. Mat and technical drawing.
fy=10.13; cx=-.55;cz=2.7;w=5.15;h=2.8
cube('Frame backing',(cx,fy-.11,cz),(w,.09,h),dark,.035)
cube('Cotton paper',(cx,fy-.17,cz),(w-.22,.03,h-.22),paper,.006)
for x in (cx-w/2,cx+w/2):cube('Vertical frame',(x,fy-.19,cz),(.11,.18,h+.12),dark,.018)
for z in (cz-h/2,cz+h/2):cube('Horizontal frame',(cx,fy-.19,z),(w+.12,.18,.11),dark,.018)
# graph nodes and ink edges, exact prepared file imports
# text faces -Y, x/z plane
front=fy-.215
def line(points,material=ink,width=.009):
 cu=bpy.data.curves.new('Import edge','CURVE');cu.dimensions='3D';cu.bevel_depth=width;cu.bevel_resolution=2;s=cu.splines.new('POLY');s.points.add(len(points)-1)
 for p,(x,z) in zip(s.points,points):p.co=(x,front,z,1)
 ob=bpy.data.objects.new('Import relation',cu);bpy.context.collection.objects.link(ob);cu.materials.append(material)
def node(x,z,label,primary=False):
 m=accent if primary else ink; bw=1.22;bh=.34
 line([(x-bw/2,z-bh/2),(x+bw/2,z-bh/2),(x+bw/2,z+bh/2),(x-bw/2,z+bh/2),(x-bw/2,z-bh/2)],m,.009)
 txt(label,(x,front-.015,z-.055),.145,m,'CENTER')
# actual init -> parser -> re, types; re -> types
node(cx,3.18,'__init__.py');node(cx,2.62,'_parser.py',True);node(cx-1.23,1.91,'_re.py');node(cx+1.23,1.91,'_types.py')
def arrow(x,z,dx=0,dz=-1):
 line([(x-dx*.10-dz*.055,z-dz*.10+dx*.055),(x,z),(x-dx*.10+dz*.055,z-dz*.10-dx*.055)],accent,.009)
line([(cx,3.01),(cx,2.79)],accent);arrow(cx,2.79)
for s in [-1,1]:line([(cx,2.45),(cx,2.28),(cx+s*1.23,2.28),(cx+s*1.23,2.08)],accent);arrow(cx+s*1.23,2.08)
line([(cx-.62,1.91),(cx+.62,1.91)],accent);arrow(cx+.62,1.91,1,0)
txt('REPOBRAIN V2',(cx-2.24,front-.016,3.76),.21,ink,font=serif)
txt('TOMLI / FOUR-FILE IMPORT SNAPSHOT',(cx-2.23,front-.016,3.48),.105,ink)
txt('43a86ade  •  imports, not function calls',(cx-2.23,front-.016,1.48),.105,ink)
# right physical label
cube('Museum label',(3.17,fy-.055,2.5),(1.65,.037,1.25),paper,.008)
txt('RepoBrain V2',(2.48,fy-.083,2.92),.19,ink,font=serif)
txt('The architecture of code\n\nA browser-based map of\nsource modules and their\nverified import relationships.',(2.48,fy-.084,2.62),.108,ink)
# minimal bench along left gallery wall, off camera path
cube('Bench seat',(-3.75,5.0,.52),(1.0,2.2,.15),wood[4],.055)
for y in (4.25,5.75):cube('Bench leg',(-3.75,y,.25),(.76,.14,.45),dark,.035)
# camera with original uninterrupted path
bpy.ops.object.camera_add();cam=bpy.context.object;scene.camera=cam;cam.data.lens=23;cam.data.sensor_width=36;cam.data.clip_end=60
# entrance shows sign and portal; forward through threshold; graph approached
keys=[(1,(-.45,-7.7,1.66),(-.3,2.5,2.25),23),(19,(-.30,-3.0,1.68),(0,7.5,2.4),23),(38,(.0,2.5,1.68),(-.4,10.15,2.65),25),(60,(-.47,6.35,1.75),(-.55,10.1,2.65),30)]
for frame,pos,target,lens in keys:
 cam.location=pos;cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.lens=lens;cam.keyframe_insert(data_path='location',frame=frame);cam.keyframe_insert(data_path='rotation_euler',frame=frame);cam.data.keyframe_insert(data_path='lens',frame=frame)
# use smooth physically connected path; frame-scrub, not slideshow
scene.frame_start=1;scene.frame_end=60;scene.render.fps=24
out=os.path.abspath('public/museum');os.makedirs(out,exist_ok=True)
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
if 'stills' in args:
 for f,n in [(1,'entrance'),(30,'corridor'),(60,'repobrain')]:scene.frame_set(f);scene.render.filepath=os.path.join(out,n+'.png');bpy.ops.render.render(write_still=True)
else:
 scene.render.resolution_x=640;scene.render.resolution_y=360;scene.cycles.samples=6;scene.render.filepath='/tmp/museum-frames/frame-';os.makedirs('/tmp/museum-frames',exist_ok=True);bpy.ops.render.render(animation=True)
