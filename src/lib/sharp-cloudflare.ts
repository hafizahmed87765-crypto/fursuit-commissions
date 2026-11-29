// Stand-in for `sharp` in the Cloudflare build (aliased in next.config.mjs): sharp is a native
// module that cannot run on Workers, so the admin upload resize uses the Cloudflare Images binding.
// Covers only the chain src/app/admin/actions.ts uses: sharp(buf).rotate().resize({ width, height }).webp({ quality }).toBuffer({ resolveWithObject: true }).
import { getCloudflareContext } from "@opennextjs/cloudflare";

type Resize = { width?: number; height?: number };
type Info = { width: number; height: number };
type ImagesBinding = {
  info(stream: ReadableStream): Promise<Partial<Info>>;
  input(stream: ReadableStream): {
    transform(t: Record<string, unknown>): { output(o: { format: string; quality?: number }): Promise<{ response(): Response }> };
  };
};

const stream = (buf: Uint8Array) => new Blob([new Uint8Array(buf)]).stream();

export default function sharp(input: Buffer) {
  let size: Resize = {};
  let quality = 84;
  const chain = {
    rotate: () => chain, // Cloudflare Images applies EXIF orientation itself.
    resize: (r: Resize) => ((size = r), chain),
    webp: (o?: { quality?: number }) => ((quality = o?.quality ?? quality), chain),
    async toBuffer(_opts?: { resolveWithObject: true }): Promise<{ data: Buffer; info: Info }> {
      const images = getCloudflareContext().env.IMAGES as unknown as ImagesBinding | undefined;
      if (!images) throw new Error("The IMAGES binding is missing from wrangler.jsonc.");
      const out = await images.input(stream(input)).transform({ ...size, fit: "scale-down" }).output({ format: "image/webp", quality });
      const data = Buffer.from(await out.response().arrayBuffer());
      const info = await images.info(stream(data));
      return { data, info: { width: info.width ?? 0, height: info.height ?? 0 } };
    },
  };
  return chain;
}
