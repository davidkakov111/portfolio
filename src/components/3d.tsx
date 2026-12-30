import { useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { Box } from "@mui/material";

const modelPath = '/david.glb';
useGLTF.preload(modelPath);

// Define the Model component to load and display a 3D model
function Model({ url, onLoad }: { url: string, onLoad: () => void }) {
    const [mouse, setMouse] = useState({ x: 0, y: 0 }); 
    
    // Access the head bone of the model
    const { scene } = useGLTF(url, true); 
    onLoad();
    const mesh = scene.getObjectByProperty('type', 'SkinnedMesh') as THREE.SkinnedMesh;
    const skeleton = mesh.skeleton;
    const headBone = skeleton.getBoneByName('head');

    // Mouse move event listener to update mouse position 
    useEffect(() => { 
        const handleMove = (e: MouseEvent) => { 
            setMouse({ 
                // normalize mouse position to -1..1 
                x: (e.clientX / window.innerWidth) * 2 - 1, 
                y: -(e.clientY / window.innerHeight) * 2 + 1, 
            }); 
        }; 
        window.addEventListener("mousemove", handleMove); 
        return () => window.removeEventListener("mousemove", handleMove); 
    }, []); 
    
    // Use the useFrame hook to update the model's orientation based on mouse position
    useFrame(() => {
        if (headBone) {
            // map mouse coordinates to angles
            const rotY = 0.2 + (mouse.x * 0.5); // left-right
            const rotX = -0.10 + (-mouse.y * 0.45); // up-down

            headBone.rotation.set(rotX, rotY, 0); // set head rotation directly
        }
    });
 
    return (
        <group position={[0, -0.13, 0]}>
            <primitive object={scene} />
        </group>
    );
}

// Define the ModelPreview component to display a static image while the 3D model is loading
function ModelPreview({ height }: { height: string }) {
    return (
        <Box
            component="img"
            src="/3d-preview.webp"
            alt="3D portrait preview"
            sx={{
                width: "100%",
                height,
                objectFit: "contain",
                display: "block",
                transform: { // responsive transform for different screen sizes to better match the 3d model's position
                    xs: "scale(1.02) translate(-3px, -2px)",
                    sm: "scale(1.04) translate(-5px, 0px)",
                    md: "scale(0.93) translate(-7px, -7px)"
                }
            }}
        />
    );
};

// Main component to render the 3D scene
export default function Object3D({largeWidth = true}: {largeWidth: boolean}) {
    const [loaded, setLoaded] = useState(false);
    const height = largeWidth ? "85vh" : "50vh";

    return (
        <Box
            sx={{
                position: "relative",
                width: "100%",
                height
            }}
        >
            {!loaded && (
                <Box sx={{ position: "absolute", inset: 0 }}>
                    <ModelPreview height={height} />
                </Box>
            )}

            <Canvas
                style={{ width: "100%", height: "100%" }}
                gl={{ alpha: true }}
                camera={{ position: [0, 0, 3], fov: 15.5 }}
            >
                <ambientLight intensity={2} />
                <Model url={modelPath} onLoad={() => setLoaded(true)} />
            </Canvas>
        </Box>
    );
}
