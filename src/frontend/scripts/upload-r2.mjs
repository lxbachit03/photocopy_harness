// Convert images to WebP and upload them to the Cloudflare R2 bucket.
//
// Usage:
//   node scripts/upload-r2.mjs [options] <file-or-dir> [...]
//
// Options:
//   --prefix <p>    Key prefix inside the bucket (e.g. "products"); default none.
//   --quality <n>   WebP quality 1-100; default 82.
//   --keep-format   Upload as-is without converting to WebP.
//   --force         Overwrite objects that already exist in the bucket.
//   --dry-run       Show what would be converted/uploaded without uploading.
//
// Reads R2_* and NEXT_PUBLIC_CDN_URL from .env.local (falls back to the
// process environment, e.g. in CI).

import { readdirSync, statSync, existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  S3Client,
  PutObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import sharp from "sharp";

const envFile = path.join(import.meta.dirname, "..", ".env.local");
if (existsSync(envFile)) process.loadEnvFile(envFile);

const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET } =
  process.env;
const CDN_URL = (process.env.NEXT_PUBLIC_CDN_URL ?? "").replace(/\/$/, "");

for (const [name, value] of Object.entries({
  R2_ACCOUNT_ID,
  R2_ACCESS_KEY_ID,
  R2_SECRET_ACCESS_KEY,
  R2_BUCKET,
})) {
  if (!value) {
    console.error(`Missing ${name} (set it in .env.local)`);
    process.exit(1);
  }
}

const args = process.argv.slice(2);
const opts = { prefix: "", quality: 82, keepFormat: false, force: false, dryRun: false };
const inputs = [];
for (let i = 0; i < args.length; i++) {
  switch (args[i]) {
    case "--prefix":
      opts.prefix = args[++i].replace(/^\/|\/$/g, "");
      break;
    case "--quality":
      opts.quality = Number(args[++i]);
      break;
    case "--keep-format":
      opts.keepFormat = true;
      break;
    case "--force":
      opts.force = true;
      break;
    case "--dry-run":
      opts.dryRun = true;
      break;
    default:
      inputs.push(args[i]);
  }
}

if (inputs.length === 0) {
  console.error("Usage: node scripts/upload-r2.mjs [options] <file-or-dir> [...]");
  process.exit(1);
}

const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".avif"]);
// Formats worth re-encoding to WebP. GIF/SVG/AVIF pass through: animated GIFs
// need special handling and SVG/AVIF are already compact.
const CONVERT_EXTS = new Set([".png", ".jpg", ".jpeg"]);
const CONTENT_TYPES = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
};

const files = [];
for (const input of inputs) {
  const stat = statSync(input);
  if (stat.isDirectory()) {
    for (const name of readdirSync(input)) {
      if (IMAGE_EXTS.has(path.extname(name).toLowerCase())) {
        files.push(path.join(input, name));
      }
    }
  } else {
    files.push(input);
  }
}

const s3 = new S3Client({
  region: "auto",
  endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: R2_ACCESS_KEY_ID,
    secretAccessKey: R2_SECRET_ACCESS_KEY,
  },
});

async function objectExists(key) {
  try {
    await s3.send(new HeadObjectCommand({ Bucket: R2_BUCKET, Key: key }));
    return true;
  } catch (err) {
    if (err.$metadata?.httpStatusCode === 404) return false;
    throw err;
  }
}

let uploaded = 0;
let skipped = 0;
for (const file of files) {
  const ext = path.extname(file).toLowerCase();
  if (!IMAGE_EXTS.has(ext)) {
    console.warn(`skip (not an image): ${file}`);
    skipped++;
    continue;
  }

  const convert = !opts.keepFormat && CONVERT_EXTS.has(ext);
  const base = path.basename(file, ext);
  const key = [opts.prefix, convert ? `${base}.webp` : `${base}${ext}`]
    .filter(Boolean)
    .join("/");
  const contentType = convert ? "image/webp" : CONTENT_TYPES[ext];

  const outBuffer = convert
    ? await sharp(file).webp({ quality: opts.quality }).toBuffer()
    : await readFile(file);
  const sizeKb = (buf) => `${Math.round(buf.length / 1024)} KB`;

  const inputSize = statSync(file).size;
  const label = convert
    ? `${file} (${Math.round(inputSize / 1024)} KB) -> ${key} (${sizeKb(outBuffer)})`
    : `${file} -> ${key} (${sizeKb(outBuffer)})`;

  if (opts.dryRun) {
    console.log(`[dry-run] ${label}`);
    continue;
  }

  if (!opts.force && (await objectExists(key))) {
    console.warn(`skip (already in bucket, use --force to overwrite): ${key}`);
    skipped++;
    continue;
  }

  await s3.send(
    new PutObjectCommand({
      Bucket: R2_BUCKET,
      Key: key,
      Body: outBuffer,
      ContentType: contentType,
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );
  uploaded++;
  console.log(`${label}`);
  if (CDN_URL) console.log(`  ${CDN_URL}/${key}`);
}

console.log(`\nDone: ${uploaded} uploaded, ${skipped} skipped.`);
