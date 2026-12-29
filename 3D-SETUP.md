# Step-by-step process to prepare a 3D character for the website
## 1. Capture your model:
Use a 3D scanning app to create an upper-body mesh in `.glb` format.

**Polycam settings:**
- Capture mode: Object
- Capture method: Video (Auto)
- Processing: Photogrammetry
- Detail: Full
- Object Masking: On

**Capture tips:**
- Use soft, diffused lighting (an overcast day outdoors works well).
- Keep the subject completely still throughout the scan.
- Capture at least three circles around the subject:
  1. From below.
  2. At eye level.
  3. From above, including the top of the head.
- Keep the entire upper body in frame and maintain consistent lighting.

Polycam allows up to 150 images per object for free. However, more images don't necessarily mean better results. Balance detail and sharpness against capture time and the subject's ability to remain still. Stop when the model is sufficiently detailed and sharp for your needs.

## 2. Import into Blender:
Open the mesh in Blender Desktop.

## 3. Add Body + Head Bones and Bind:
In Object Mode → Shift + A → Armature → Single Bone.
Name it body, place it along the spine up to the base of the neck.
Enter Edit Mode, select the tip → press E to extrude upward → name this new bone head.
Back in Object Mode, select the mesh → Shift + select the armature → Ctrl + P → With Automatic Weights.

## 4. Weight Paint:
Paint the head red, body blue, with a smooth gradient on the neck.
Top menu → Weights → Normalize All to fix overlaps.

## 5. Test in Pose Mode:
Select the armature → switch to Pose Mode.
Rotate the head bone → head should turn smoothly, neck bends naturally, no gaps.
If cracks appear → refine weights
