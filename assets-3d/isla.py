"""
isla.py — render cinematografico de una isla flotante voxel para RagsMC.
Uso:  blender -b --factory-startup -P isla.py -- <salida.png> <px> <samples> [seed]
"""
import bpy, math, random, sys
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT = argv[0] if argv else r"D:\isla.png"
RES = int(argv[1]) if len(argv) > 1 else 1200
SAMPLES = int(argv[2]) if len(argv) > 2 else 96
SEED = int(argv[3]) if len(argv) > 3 else 7
random.seed(SEED)

for ob in list(bpy.data.objects):
    bpy.data.objects.remove(ob, do_unlink=True)
for me in list(bpy.data.meshes):
    bpy.data.meshes.remove(me)
for ma in list(bpy.data.materials):
    bpy.data.materials.remove(ma)
scene = bpy.context.scene

# ---------------------------------------------------------------- materiales
def mat(name, base, rough=0.85, metal=0.0, emit=None, emit_str=0.0, trans=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*base, 1.0)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if emit is not None:
        b.inputs["Emission Color"].default_value = (*emit, 1.0)
        b.inputs["Emission Strength"].default_value = emit_str
    if trans > 0:
        b.inputs["Transmission Weight"].default_value = trans
        b.inputs["IOR"].default_value = 1.333
    return m

M_TOP = mat("GrassTop", (0.150, 0.420, 0.082), 0.80)
M_SIDE = mat("GrassSide", (0.098, 0.238, 0.062), 0.88)
M_DIRT = mat("Dirt", (0.215, 0.125, 0.070), 0.95)
M_STONE = mat("Stone", (0.135, 0.145, 0.170), 0.78)
M_STONE_D = mat("StoneDeep", (0.075, 0.082, 0.105), 0.82)
M_WOOD = mat("Wood", (0.150, 0.088, 0.050), 0.90)
M_LEAF = mat("Leaf", (0.062, 0.235, 0.075), 0.70)
M_WATER = mat("Water", (0.030, 0.190, 0.360), 0.04, trans=0.72, emit=(0.05, 0.22, 0.42), emit_str=0.25)
M_CORE = mat("Core", (0.950, 0.260, 0.100), 0.30, emit=(1.0, 0.32, 0.12), emit_str=5.0)
M_MOSS = mat("Moss", (0.090, 0.265, 0.085), 0.92)
M_FLOWER = mat("Flower", (0.820, 0.320, 0.180), 0.60, emit=(0.9, 0.35, 0.15), emit_str=0.4)

MATS = [M_TOP, M_SIDE, M_DIRT, M_STONE, M_STONE_D, M_WOOD, M_LEAF, M_WATER, M_CORE, M_MOSS, M_FLOWER]
IDX = {m.name: i for i, m in enumerate(MATS)}

solid = {}

# ---------------------------------------------------------------- isla principal
R = 9.6
for x in range(-13, 14):
    for y in range(-13, 14):
        r = math.hypot(x, y)
        ang = math.atan2(y, x)
        wob = (1.0 + 0.15 * math.sin(ang * 3.1 + SEED * 0.7)
                   + 0.07 * math.sin(ang * 7.3 + 2.0)
                   + 0.04 * math.sin(ang * 13.0))
        edge = R * wob
        if r > edge:
            continue
        if r > edge - 0.9 and random.random() < 0.0:
            continue

        n = 1.0 - r / max(edge, 0.001)
        depth = 5 + int(n ** 0.62 * 15.0)
        depth = max(3, min(depth, 17))

        top = 1 if random.random() < 0.11 else 0
        solid[(x, y, top)] = "GrassTop"
        solid[(x, y, top - 1)] = "GrassSide"
        for z in range(top - 2, top - 2 - (depth - 2), -1):
            deep = (top - z) / max(depth, 1)
            solid[(x, y, z)] = "Dirt" if deep < 0.30 else ("Stone" if deep < 0.72 else "StoneDeep")
        for z in range(top - 1, top - 1 - depth, -1):
            if random.random() < 0.030 and (x, y, z) in solid:
                solid[(x, y, z)] = "Moss"
        if r < 2.6 and random.random() < 0.6:
            solid[(x, y, top - 1 - depth)] = "Core"

# ---------------------------------------------------------------- arbol
def tree(tx, ty, basez, trunk=6, crown=3.1, hue=0):
    for h in range(trunk):
        solid[(tx, ty, basez + h)] = "Wood"
    for dx in range(-crown.__int__() - 2, crown.__int__() + 3):
        for dy in range(-crown.__int__() - 2, crown.__int__() + 3):
            for dz in range(trunk - 2, trunk + 4):
                d = math.sqrt(dx * dx + dy * dy + (dz - (trunk + 0.4)) ** 2 * 1.5)
                if d < crown and random.random() < 0.88:
                    p = (tx + dx, ty + dy, basez + dz)
                    if p not in solid:
                        solid[p] = "Leaf"

tree(-4, 3, 1, 6, 3.1)
tree(6, 4, 1, 4, 2.3)
tree(-6, -4, 1, 3, 2.0)

# flores / detalles en la superficie
for _ in range(26):
    x = random.randint(-8, 8)
    y = random.randint(-8, 8)
    if (x, y, 1) in solid:
        solid[(x, y, 2)] = "Flower"

# ---------------------------------------------------------------- agua
pond = [(2, 6), (3, 6), (4, 6), (2, 7), (3, 7)]
for px, py in pond:
    for z in (2, 1, 0):
        if (px, py, z) in solid:
            solid[(px, py, z)] = "Water"
            break

def rim_towards(theta):
    best = None
    br = -1.0
    for (x, y, z) in list(solid.keys()):
        if z not in (1, 2):
            continue
        r = math.hypot(x, y)
        if r < 5.0:
            continue
        a = math.atan2(y, x)
        d = abs((a - theta + math.pi) % (2 * math.pi) - math.pi)
        if d < 0.20 and r > br:
            br = r
            best = (x, y, z, r)
    return best

rim = rim_towards(math.radians(247))
if rim:
    rx, ry, rz, rr = rim
    ox = int(round(rx / rr * (rr + 2.0)))
    oy = int(round(ry / rr * (rr + 2.0)))
    for i, z in enumerate(range(rz, -24, -1)):
        solid[(rx, ry, z)] = "Water"
        if i >= 3:
            solid[(ox, oy, z)] = "Water"
    for i in range(7):
        solid[(ox + random.randint(-1, 1), oy + random.randint(-1, 1), -8 - i * 2)] = "Water"

def minor(cx, cy, cz, size, seed_off):
    random.seed(SEED + seed_off)
    n = int(size) + 2
    for x in range(-n, n + 1):
        for y in range(-n, n + 1):
            r = math.hypot(x, y)
            if r > size + random.random() * 0.7:
                continue
            solid[(cx + x, cy + y, cz)] = "GrassTop"
            solid[(cx + x, cy + y, cz - 1)] = "GrassSide"
            d = int((1 - r / max(size, 0.1)) * size * 1.9) + 1
            for k in range(1, d):
                solid[(cx + x, cy + y, cz - 1 - k)] = "Dirt" if k < d * 0.4 else "Stone"
            if r < 0.9:
                solid[(cx + x, cy + y, cz - 1 - d)] = "Core"
    tree(cx, cy, cz + 1, 3, 1.9)

minor(23, 11, 8, 4.2, 1)
minor(-23, -13, 11, 3.0, 2)
minor(17, -21, 3, 2.4, 3)
random.seed(SEED)

# ---------------------------------------------------------------- mallado
def q(dx, dy, dz):
    if dz == 1:
        return [(0, 1, 0), (1, 1, 0), (1, 1, 1), (0, 1, 1)]
    if dz == -1:
        return [(0, 0, 1), (1, 0, 1), (1, 0, 0), (0, 0, 0)]
    if dx == 1:
        return [(1, 0, 0), (1, 1, 0), (1, 1, 1), (1, 0, 1)]
    if dx == -1:
        return [(0, 0, 1), (0, 1, 1), (0, 1, 0), (0, 0, 0)]
    if dy == 1:
        return [(1, 1, 1), (1, 1, 0), (0, 1, 0), (0, 1, 1)]
    return [(0, 0, 0), (1, 0, 0), (1, 0, 1), (0, 0, 1)]

DIRS = [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]

def side_mat(name):
    """Las caras laterales de un bloque de pasto muestran tierra, como en Minecraft."""
    if name == "GrassTop":
        return "GrassSide"
    return name

verts, faces, fmat = [], [], []
for (x, y, z), name in solid.items():
    for d in DIRS:
        if (x + d[0], y + d[1], z + d[2]) in solid:
            continue
        base = len(verts)
        verts.extend([(x + px, y + py, z + pz) for px, py, pz in q(*d)])
        faces.append((base, base + 1, base + 2, base + 3))
        fmat.append(IDX[side_mat(name) if d[2] == 0 else name])

me = bpy.data.meshes.new("Island")
me.from_pydata(verts, [], faces)
me.update()
for m in MATS:
    me.materials.append(m)
for i, p in enumerate(me.polygons):
    p.material_index = fmat[i]
    p.use_smooth = False

ob = bpy.data.objects.new("Island", me)
scene.collection.objects.link(ob)

bev = ob.modifiers.new("Bevel", "BEVEL")
bev.width = 0.018
bev.segments = 2
bev.limit_method = "ANGLE"
bev.angle_limit = math.radians(30)

# ---------------------------------------------------------------- camara
cam_data = bpy.data.cameras.new("Cam")
cam_data.lens = 72
cam_data.sensor_width = 36
cam_data.dof.use_dof = True
cam_data.dof.aperture_fstop = 2.2

cam = bpy.data.objects.new("Cam", cam_data)
scene.collection.objects.link(cam)
scene.camera = cam

target = bpy.data.objects.new("Target", None)
target.location = (0.0, -1.0, -6.0)
scene.collection.objects.link(target)
cam_data.dof.focus_object = target
cam_data.dof.focus_distance = 68.0

tc = cam.constraints.new("TRACK_TO")
tc.target = target
tc.track_axis = "TRACK_NEGATIVE_Z"
tc.up_axis = "UP_Y"

cam.location = (47.0, -48.0, 16.5)

# ---------------------------------------------------------------- luces
def light(name, kind, loc, energy, color, size=8.0, rot=None):
    ld = bpy.data.lights.new(name, kind)
    ld.energy = energy
    ld.color = color
    if kind == "AREA":
        ld.size = size
        ld.shape = "DISK"
    if kind == "SUN":
        ld.angle = math.radians(2.8)
    lo = bpy.data.objects.new(name, ld)
    lo.location = loc
    scene.collection.objects.link(lo)
    if rot:
        lo.rotation_euler = rot
    return lo

key = light("Key", "SUN", (14, -16, 20), 4.6, (1.0, 0.90, 0.76))
key.rotation_euler = (math.radians(58), 0, math.radians(46))

fill = light("Fill", "AREA", (-24, -20, 12), 13000, (0.42, 0.62, 1.0), 24.0)
fill.rotation_euler = (math.radians(72), 0, math.radians(-52))

rim = light("Rim", "AREA", (-6, 22, 6), 14000, (1.0, 0.30, 0.16), 12.0)
rim.rotation_euler = (math.radians(80), 0, math.radians(196))

under = light("Under", "AREA", (2, -4, -22), 2600, (1.0, 0.42, 0.20), 14.0)
under.rotation_euler = (math.radians(180), 0, 0)

edge = light("Edge", "AREA", (22, 4, -4), 5000, (0.55, 0.75, 1.0), 12.0)
edge.rotation_euler = (math.radians(90), 0, math.radians(100))

# ---------------------------------------------------------------- mundo
world = bpy.data.worlds[0] if bpy.data.worlds else bpy.data.worlds.new("W")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
bg.inputs["Color"].default_value = (0.010, 0.014, 0.022, 1.0)
bg.inputs["Strength"].default_value = 1.7

# ---------------------------------------------------------------- compositor
# Blender 5.x: el compositor vive en un node group propio, no en scene.node_tree.
try:
    ng = bpy.data.node_groups.new("RagsComp", "CompositorNodeTree")
    scene.compositing_node_group = ng
    ng.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    rl = ng.nodes.new("CompositorNodeRLayers")
    glare = ng.nodes.new("CompositorNodeGlare")
    out = ng.nodes.new("NodeGroupOutput")
    glare.inputs["Quality"].default_value = "High"
    glare.inputs["Threshold"].default_value = 0.85
    glare.inputs["Strength"].default_value = 0.40
    glare.inputs["Size"].default_value = 0.58
    for want in ("Bloom", "Fog Glow", "BLOOM", "FOG_GLOW"):
        try:
            glare.inputs["Type"].default_value = want
            print("GLARE_TYPE", want)
            break
        except Exception:
            continue
    ng.links.new(rl.outputs["Image"], glare.inputs["Image"])
    ng.links.new(glare.outputs["Image"], out.inputs[0])
except Exception as exc:
    print("COMPOSITOR_SKIP", exc)

# ---------------------------------------------------------------- render
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
scene.cycles.denoiser = "OPENIMAGEDENOISE"
scene.cycles.max_bounces = 10
scene.cycles.transmission_bounces = 10
scene.cycles.transparent_max_bounces = 12
scene.cycles.use_adaptive_sampling = True
scene.cycles.adaptive_threshold = 0.02
scene.render.resolution_x = RES
scene.render.resolution_y = RES
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.render.image_settings.color_depth = "16"
scene.render.filepath = OUT
scene.view_settings.view_transform = "AgX"
try:
    scene.view_settings.look = "AgX - Punchy"
except Exception:
    pass
scene.view_settings.exposure = 1.55

# ---------------------------------------------------------------- animacion
# Frame opcional: balanceo suave de la isla para un loop corto.
FRAME = int(argv[4]) if len(argv) > 4 else -1
FRAMES = int(argv[5]) if len(argv) > 5 else 0
if FRAME >= 0 and FRAMES > 0:
    t = (FRAME / float(FRAMES)) * math.tau
    ob.location.z = 0.60 * math.sin(t)
    ob.rotation_euler[2] = 0.085 * math.sin(t + 0.7)
    ob.rotation_euler[0] = 0.012 * math.sin(t * 2.0)
    # el nucleo respira
    M_CORE.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 4.2 + 1.6 * math.sin(t + 1.2)
    if OUT.endswith(".png"):
        OUT = OUT[:-4] + "_%04d.png" % FRAME
        scene.render.filepath = OUT

bpy.ops.render.render(write_still=True)
print("RENDER_OK", OUT)
