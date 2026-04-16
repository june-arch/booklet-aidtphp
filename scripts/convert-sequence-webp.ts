import sharp from 'sharp';
import { promises as fs } from 'fs';
import path from 'path';

const SEQUENCE_DIR = path.join(process.cwd(), 'public/sequence');
const OUTPUT_DIR = path.join(process.cwd(), 'public/sequence-webp');
const TOTAL_FRAMES = 192;
const QUALITY = 85;

async function convertFrame(frameNum: number): Promise<{ input: number; output: number }> {
  const inputName = `ezgif-frame-${String(frameNum).padStart(3, '0')}.png`;
  const outputName = `ezgif-frame-${String(frameNum).padStart(3, '0')}.webp`;
  const inputPath = path.join(SEQUENCE_DIR, inputName);
  const outputPath = path.join(OUTPUT_DIR, outputName);

  const [inputStats, outputBuffer] = await Promise.all([
    fs.stat(inputPath),
    sharp(inputPath)
      .webp({ quality: QUALITY, effort: 6 })
      .toBuffer()
  ]);

  await fs.writeFile(outputPath, outputBuffer);
  return { input: inputStats.size, output: outputBuffer.length };
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  console.log(`Converting ${TOTAL_FRAMES} frames to WebP (quality=${QUALITY})...`);

  let totalInput = 0;
  let totalOutput = 0;

  const BATCH_SIZE = 10;
  for (let i = 1; i <= TOTAL_FRAMES; i += BATCH_SIZE) {
    const batch = Array.from(
      { length: Math.min(BATCH_SIZE, TOTAL_FRAMES - i + 1) },
      (_, j) => i + j
    );

    const results = await Promise.all(batch.map(convertFrame));
    for (const { input, output } of results) {
      totalInput += input;
      totalOutput += output;
    }

    const progress = Math.min(i + BATCH_SIZE - 1, TOTAL_FRAMES);
    const savings = ((1 - totalOutput / totalInput) * 100).toFixed(1);
    process.stdout.write(`\rProgress: ${progress}/${TOTAL_FRAMES} | ` +
      `Input: ${(totalInput / 1024 / 1024).toFixed(1)}MB | ` +
      `Output: ${(totalOutput / 1024 / 1024).toFixed(1)}MB | Savings: ${savings}%`);
  }

  console.log(`\n\nConversion complete! Total reduction: ${((1 - totalOutput / totalInput) * 100).toFixed(1)}%`);
}

main().catch(console.error);