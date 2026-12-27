interface MasonryOptions {
	columns: number;
	/** Space between the photos, as a fraction of the layout's width. */
	gap: number;
}

interface Tile {
	x: number;
	y: number;
	width: number;
	height: number;
}

/** Photos at least this wide may take two columns. */
const WIDE_RATIO = 1.7;
/** How much the height of a photo may change to line up with its neighbours; the photo is cropped to fit. */
const MAX_STRETCH = 0.07;
/** The last photos are tried in every column, to find where the columns end at about the same height. */
const TAIL_LENGTH = 8;

/**
 * Arranges photos in columns, in order, each in the shortest column so far. Some wide photos take two columns.
 * All columns end at the same height. Everything is measured in widths of the layout, so it scales with the page.
 */
function arrange(ratios: number[], { columns, gap }: MasonryOptions) {
	const columnWidth = (1 - (columns - 1) * gap) / columns;
	const wideWidth = 2 * columnWidth + gap;
	const heightOf = (index: number) => columnWidth / ratios[index];

	const tiles: Tile[] = [];
	// Where each column ends, and its photos that can still change height: those after its last wide photo.
	const ends = Array<number>(columns).fill(0);
	const loose = Array.from({ length: columns }, (): number[] => []);

	const place = (index: number, column: number) => {
		tiles[index] = {
			x: column * (columnWidth + gap),
			y: ends[column],
			width: columnWidth,
			height: heightOf(index),
		};
		ends[column] += heightOf(index) + gap;
		loose[column].push(index);
	};

	/** Change in height, as a fraction, that the loose photos need for the column to end at `end`. */
	const stretchTo = (column: number, end: number) => {
		const difference = end - ends[column];
		if (Math.abs(difference) < 1e-9) return 0;
		return difference / loose[column].reduce((total, index) => total + tiles[index].height, 0);
	};

	const endAt = (column: number, end: number) => {
		const scale = 1 + stretchTo(column, end);
		let y = loose[column].length ? tiles[loose[column][0]].y : end;

		for (const index of loose[column]) {
			tiles[index].y = y;
			tiles[index].height *= scale;
			y += tiles[index].height + gap;
		}
		ends[column] = end;
	};

	const placeWide = (index: number) => {
		const shortest = Math.min(...ends);
		let best: { column: number; end: number } | undefined;

		for (let column = 0; column < columns - 1; column++) {
			const pair = [column, column + 1];
			if (!pair.some((item) => ends[item] === shortest)) continue;

			// A column without loose photos cannot move, so the other one has to come to it.
			const fixed = pair.find((item) => !loose[item].length);
			const end = fixed === undefined ? (ends[column] + ends[column + 1]) / 2 : ends[fixed];
			const fits = pair.every((item) => Math.abs(stretchTo(item, end)) <= MAX_STRETCH);

			if (fits && (!best || end < best.end)) best = { column, end };
		}
		if (!best) return false;

		const { column, end } = best;
		const height = wideWidth / ratios[index];

		tiles[index] = { x: column * (columnWidth + gap), y: end, width: wideWidth, height };
		for (const item of [column, column + 1]) {
			endAt(item, end);
			ends[item] = end + height + gap;
			loose[item] = [];
		}
		return true;
	};

	const tailStart = Math.max(0, ratios.length - TAIL_LENGTH);

	for (let index = 0; index < tailStart; index++) {
		if (ratios[index] >= WIDE_RATIO && placeWide(index)) continue;
		place(index, ends.indexOf(Math.min(...ends)));
	}

	const tail = ratios.slice(tailStart).map((_, offset) => tailStart + offset);
	const looseHeights = loose.map((indexes) => indexes.reduce((total, index) => total + tiles[index].height, 0));
	const finalEnd = (ends.reduce((a, b) => a + b, 0) + tail.reduce((sum, i) => sum + heightOf(i) + gap, 0)) / columns;
	let bestChoice = 0;
	let bestStretch = Infinity;

	// Each choice is a number whose digits, in base `columns`, are the columns of the last photos.
	const columnIn = (choice: number, offset: number) => Math.floor(choice / columns ** offset) % columns;

	for (let choice = 0; choice < columns ** tail.length; choice++) {
		const choiceEnds = [...ends];
		const heights = [...looseHeights];

		tail.forEach((index, offset) => {
			const column = columnIn(choice, offset);
			choiceEnds[column] += heightOf(index) + gap;
			heights[column] += heightOf(index);
		});

		const stretch = Math.max(
			...choiceEnds.map((end, column) => (heights[column] ? Math.abs(finalEnd - end) / heights[column] : Infinity))
		);
		if (stretch < bestStretch) {
			bestStretch = stretch;
			bestChoice = choice;
		}
	}

	tail.forEach((index, offset) => place(index, columnIn(bestChoice, offset)));
	ends.forEach((_, column) => endAt(column, finalEnd));

	return { tiles, height: finalEnd - gap };
}

const percent = (value: number) => `${(value * 100).toFixed(3)}%`;

/** A masonry layout as CSS values: the shape of the container, and the inset and width of each photo in it. */
export function createMasonry(ratios: number[], options: MasonryOptions) {
	const { tiles, height } = arrange(ratios, options);

	return {
		aspectRatio: (1 / height).toFixed(5),
		tiles: tiles.map((tile) => ({
			inset: [
				tile.y / height,
				1 - tile.x - tile.width,
				1 - (tile.y + tile.height) / height,
				tile.x,
			]
				.map((value) => percent(Math.max(0, value)))
				.join(" "),
			viewportWidth: `${Math.ceil(tile.width * 100)}vw`,
		})),
	};
}
