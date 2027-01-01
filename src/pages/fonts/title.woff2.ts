import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import type { APIRoute } from 'astro';
// @ts-expect-error The package ships no type declarations.
import subsetFont from 'subset-font';
import { getTitleFontSpec } from '../../lib/titleFont';

const source = createRequire(import.meta.url).resolve(
  '@expo-google-fonts/zcool-xiaowei/400Regular/ZCOOLXiaoWei_400Regular.ttf'
);

export const GET: APIRoute = async () => {
  const { text } = await getTitleFontSpec();
  const font = await subsetFont(await readFile(source), text, { targetFormat: 'woff2' });
  return new Response(new Uint8Array(font), { headers: { 'Content-Type': 'font/woff2' } });
};
