# 3D architecture

## Stack

**three.js 0.187 only.** It is one MIT dependency with no install scripts, and it is reviewed before install.

- **React Three Fiber, Drei and postprocessing:** not used. The scenes are small and imperative, and adding the React layer would add bundle size and React 19 compatibility risk without a real benefit.
- **3Dmol.js and Mol*:** rejected. They are built for PDB and SDF research viewers, are much heavier, and don't support the pedagogical animation and lattice picking we need.
- **GSAP:** not needed. Motion (already installed) handles the UI animation.
- **Molecular coordinates:** written by hand from standard experimental values (see "Accuracy" below) rather than fetched from PubChem at runtime.

## Files

| File | Role |
|---|---|
| `data/models.ts` | Pure data and generators: molecules (H₂O, CO₂, H₂, O₂, N₂, HCl, HF, CH₄, NH₃), `rockSalt()`, `fcc()`, `ionRatio()`, `SHELLS`. No three.js import, so it can be unit-tested. |
| `lib/pairs.ts` | Maps a Discover pair to an outcome: an example compound, several possible compounds, or none. |
| `lib/scene3d.ts` | The WebGL scene builder. It is loaded only through `import()`, so three.js is a separate chunk that is never in the initial bundle. |
| `components/Viewer3D.tsx` | The reusable viewer: lazy mount, controls, fallback and cleanup. |
| `components/Models3D.tsx` | Chapter compositions: Octet lab, Molecule explorer, Salt crystal, Copper lattice, Home hero molecule. |
| `tests/models.test.ts` | Checks geometry and stoichiometry. |

## Viewer behaviour

**Mounting**
- The scene mounts only within 600px of the viewport and is disposed when scrolled further away. Disposal covers geometries, materials, textures, the renderer and `forceContextLoss`, which keeps the number of live WebGL contexts small.
- WebGL support is probed once per viewer, and the probe context is released immediately.
- If WebGL is unavailable, or the import fails, the static fallback stays visible: the formula, the 2D rings, or the existing SVG and Lewis diagrams. A sentence explains that 3D isn't available.

**Rendering**
- Rendering is on demand. The loop runs while something moves (auto-rotate, the electron sea, damping) and sleeps after 30 still frames.
- It pauses while the viewer is offscreen (IntersectionObserver).
- Only one frame is ever pending. An earlier version re-scheduled from the controls' change event and doubled its frame count every frame, freezing the match screen; this was found by profiling and fixed.

**Performance**
- Pixel ratio is capped at 1.5.
- Lattices use `InstancedMesh` with 16×10-segment spheres: 125 ions for NaCl and 172 atoms for Cu.

**Controls**
- Drag to orbit, pinch or wheel to zoom.
- Buttons for rotate left and right, zoom in and out, reset, and pause motion.
- A ball-and-stick or space-filling toggle for molecules.
- Every button has a label.

**Reduced motion**
- No auto-rotation, no damping, no electron drift, and no pause button. The models are still fully rotatable by hand.

**Print**
- Shows the fallback only; the canvas and controls are hidden.

**Lighting**
- A hemisphere fill, a warm key and a cool rim light, with ACES tone mapping. Element colors are CPK-based, tuned to the palette.

## Accuracy

**Molecules (Å and degrees, standard gas-phase values)**
- H₂O: O–H 0.958, 104.5°
- CO₂: C=O 1.16, linear
- H₂: 0.741
- O₂: 1.208
- N₂: 1.098
- HCl: 1.275
- HF: 0.917
- CH₄: C–H 1.087, tetrahedral
- NH₃: N–H 1.012, about 107° (approximate placement)

**Lattices**
- NaCl, KCl, NaF, MgO and CaO use the rock-salt structure with real lattice constants. Tests confirm each bulk ion has 6 opposite-charge nearest neighbors.
- Cu is fcc with a = 3.615 Å. Tests confirm 12 nearest neighbors.

**Labelled representations**
- Lone-pair dot positions are labelled schematic.
- The O₂ caption says the Lewis double bond hides its two unpaired electrons.
- The shell model says electrons do not travel on tracks.
- The electron sea says it is a conceptual picture.
- Lattice captions say the crystal continues and contains no molecules.

**Ionic compounds without a modelled crystal (MgCl₂, Al₂O₃, CaF₂…)**
- These appear as a **formula-unit ratio** and are labelled as not a molecule.

**Discover pairs**
- A pair never implies a unique compound. Multiple oxidation states (Fe, Cu) show every option, and covalent pairs with several molecules (N–O, S–O, P–Cl) say so.
- No compatibility percentages are shown.

**3D supplements the diagrams**
- 3D never replaces a required Lewis diagram; all the Lewis diagrams remain.

## Not verified

- Performance on real school hardware and on physical phones. Testing used desktop Chrome with hardware GL and headless Chromium with SwiftShader software GL (about 33–60 fps in the shell and molecule scenes).
- Touch rotation on a real touchscreen. Only emulation was used.
