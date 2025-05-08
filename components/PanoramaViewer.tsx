"use client";

import type React from "react";
import { useRef, useEffect, useState } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { Sphere, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { Loader2 } from "lucide-react";
import usePanoramaControls from "../hooks/usePanoramaControls";

interface PanoramaViewerProps {
	imageUrl: string;
	initialFov?: number;
	minFov?: number;
	maxFov?: number;
}

const Panorama: React.FC<{ imageUrl: string }> = ({ imageUrl }) => {
	const texture = useTexture(imageUrl, (texture) => {
		texture.colorSpace = THREE.SRGBColorSpace;
	});

	return (
		<Sphere args={[500, 60, 40]} scale={[-1, 1, 1]}>
			<meshBasicMaterial map={texture} side={THREE.BackSide} />
		</Sphere>
	);
};

const CameraController: React.FC<{
	initialFov: number;
	minFov: number;
	maxFov: number;
}> = ({ initialFov, minFov, maxFov }) => {
	const { camera, gl } = useThree();
	const controls = usePanoramaControls(
		camera as THREE.PerspectiveCamera,
		gl.domElement,
		{
			initialFov,
			minFov,
			maxFov,
		},
	);

	useFrame(() => {
		controls.update();
	});

	return null;
};

const PanoramaViewer: React.FC<PanoramaViewerProps> = ({
	imageUrl,
	initialFov = 75,
	minFov = 30,
	maxFov = 90,
}) => {
	const containerRef = useRef<HTMLDivElement>(null);
	const [processedImageUrl, setProcessedImageUrl] = useState<string | null>(
		null,
	);
	const [error, setError] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const processImage = async () => {
			setIsLoading(true);
			setError(null);

			try {
				// Check if the image is a TIFF
				if (
					imageUrl.toLowerCase().endsWith(".tif") ||
					imageUrl.toLowerCase().endsWith(".tiff")
				) {
					const response = await fetch(
						`/api/process-tiff?url=${encodeURIComponent(imageUrl)}`,
					);

					if (!response.ok) {
						throw new Error("Failed to process TIFF image");
					}

					const blob = await response.blob();
					const url = URL.createObjectURL(blob);
					setProcessedImageUrl(url);
				} else {
					setProcessedImageUrl(imageUrl);
				}
			} catch (err) {
				setError(err instanceof Error ? err.message : "Failed to load image");
			} finally {
				setIsLoading(false);
			}
		};

		processImage();

		return () => {
			if (processedImageUrl) {
				URL.revokeObjectURL(processedImageUrl);
			}
		};
	}, [imageUrl, processedImageUrl]);

	useEffect(() => {
		const handleResize = () => {
			if (containerRef.current) {
				containerRef.current.style.height = `${window.innerHeight}px`;
			}
		};

		handleResize();
		window.addEventListener("resize", handleResize);

		return () => {
			window.removeEventListener("resize", handleResize);
		};
	}, []);

	if (error) {
		return (
			<div className="flex items-center justify-center w-full h-screen bg-background text-foreground">
				<div className="text-center">
					<p className="text-red-500">Error: {error}</p>
					{/* biome-ignore lint/a11y/useButtonType: <explanation> */}
					<button
						onClick={() => window.location.reload()}
						className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
					>
						Retry
					</button>
				</div>
			</div>
		);
	}

	if (isLoading || !processedImageUrl) {
		return (
			<div className="flex items-center justify-center w-full h-screen bg-background">
				<Loader2 className="w-8 h-8 animate-spin text-primary" />
			</div>
		);
	}

	return (
		<div ref={containerRef} style={{ width: "100%", height: "100vh" }}>
			<Canvas camera={{ fov: initialFov, near: 0.1, far: 1000 }}>
				<CameraController
					initialFov={initialFov}
					minFov={minFov}
					maxFov={maxFov}
				/>
				<Panorama imageUrl={processedImageUrl} />
			</Canvas>
		</div>
	);
};

export default PanoramaViewer;
