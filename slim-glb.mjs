import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { prune } from "@gltf-transform/functions";

const [, , input, output] = process.argv;

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(input);

for (const m of doc.getRoot().listMaterials()) {
  m.setBaseColorTexture(null);
  m.setMetallicRoughnessTexture(null);
  m.setOcclusionTexture(null);
  m.setEmissiveTexture(null);
}

await doc.transform(prune());
await io.write(output, doc);
console.log("Wrote", output);