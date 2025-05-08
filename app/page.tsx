import PanoramaViewer from "@/components/PanoramaViewer";
import Image from "next/image";

export default function Home() {
	const tiffImageUrl = "https://cdn.eso.org/images/large/eso0932a.jpg";
	return (
		<div style={{ width: "100%", height: "100vh" }}>
			<PanoramaViewer
				imageUrl={tiffImageUrl}
				initialFov={75}
				minFov={30}
				maxFov={90}
			/>
		</div>
	);
}
