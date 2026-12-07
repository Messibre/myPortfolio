import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";
import { visiblePlates, type Plate } from "@/lib/portfolio";
import type { SizedPlate } from "@/components/book/plate-viewer";

/** Reads PNG/JPEG/WebP dimensions from the file header so next/image reserves exact space. */
function readDimensions(buffer: Buffer): { width: number; height: number } | null {
  if (buffer.length > 24 && buffer.toString("ascii", 1, 4) === "PNG") {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }
  if (buffer.length > 30 && buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") {
    const chunk = buffer.toString("ascii", 12, 16);
    if (chunk === "VP8X") {
      return { width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3) };
    }
    if (chunk === "VP8 ") {
      return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
    }
    if (chunk === "VP8L") {
      const bits = buffer.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
  }
  if (buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset < buffer.length - 9) {
      if (buffer[offset] !== 0xff) return null;
      const marker = buffer[offset + 1];
      const length = buffer.readUInt16BE(offset + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { height: buffer.readUInt16BE(offset + 5), width: buffer.readUInt16BE(offset + 7) };
      }
      offset += 2 + length;
    }
  }
  return null;
}

/** Only plates whose file exists in /public/plates are shown; missing files render nothing. */
export function loadPlates(plates: Plate[] | undefined): SizedPlate[] {
  const out: SizedPlate[] = [];
  for (const plate of visiblePlates(plates)) {
    try {
      const file = readFileSync(path.join(process.cwd(), "public", "plates", path.basename(plate.src)));
      const size = readDimensions(file);
      if (size) out.push({ ...plate, src: path.basename(plate.src), ...size });
    } catch {
      /* file not added yet */
    }
  }
  return out;
}
