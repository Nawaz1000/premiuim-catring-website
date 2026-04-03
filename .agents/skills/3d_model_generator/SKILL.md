---
name: 3D Model Generator
description: A specialized skill for generating procedural, highly-detailed 3D models for React Three Fiber and Three.js
---

# 3D Model Generator Skill

This skill provides advanced capabilities for generating procedural 3D models and compositions directly within React Three Fiber or Three.js code, avoiding the need for external asset loading.

## Usage

When asked to generate or modify a 3D model, apply the following principles:

### 1. Procedural Geometry & Composition
- **Avoid simple shapes where possible:** Instead of a single sphere or box, use `group` combined with multiple scaled, rotated, and positioned primitives (e.g., `icosahedronGeometry`, `dodecahedronGeometry`, `capsuleGeometry`, `latheGeometry`) to build complex objects.
- **Instancing for Density:** For items like rice, grass, hair, or small particles, always use `<Instances>` and `<Instance>` to prevent performance bottlenecks. Render counts can easily reach 10k–20k if using simple geometries like `cylinderGeometry` with low segments (e.g., 6).
- **LatheGeometry for Custom Vessels:** Use `latheGeometry` with `new THREE.Vector2()` paths for creating custom pots, bowls, plates, and bottles.

### 2. High-Fidelity Materials
- Use `<meshPhysicalMaterial>` for premium realistic surfaces.
- **Metals:** `metalness={1}`, `roughness={0.1}`, `clearcoat={1}`.
- **Liquids (Gravy/Sauce):** Use `transmission` or high `sheen`, specific `ior`, `roughness={0}`, and `clearcoat={1}`. Add blending layers (like `AdditiveBlending`) for oils or spices.
- **Rough Organic Materials (Meat/Coals):** Use `roughness={0.9}` or `1.0`, add emissive properties sparingly for glowing effects (like fire coals), and combine with random scaling.

### 3. Lighting & Environment
- Always wrap scenes in `<Suspense fallback={null}>` with an `<Environment preset="studio" />` or similar to provide realistic reflections.
- Combine `<ambientLight>`, `<spotLight>`, and small `<pointLight>` sources exactly where the focus is needed (e.g., inside fires, near reflective surfaces).
- Enable `<BakeShadows />` to optimize shadow processing, and `<ContactShadows>` for grounded realism.

### 4. Code Generation Rules
- Do NOT assume the availability of external textures (`.png`, `.jpg`, `.glb`, `.gltf`) unless the user explicitly provides them. 
- Build textures procedurally using vertex colors, varying primitive colors, or glowing emissive layers.
- Example: Instead of a textured log, create a cylinder colored dark brown with `dodecahedrons` embedded as knots. 

By following these instructions, you will construct highly realistic, production-ready 3D components exclusively using code.
