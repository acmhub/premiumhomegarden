import { join } from "node:path";
import sharp from "sharp";

/** Width divided by height of an image in `public`. Runs at build time, on the server only. */
export async function getImageRatio(source: string) {
	const { width, height } = await sharp(join(process.cwd(), "public", source)).metadata();
	return Number((width / height).toFixed(3));
}
