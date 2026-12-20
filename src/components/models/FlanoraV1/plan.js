// Illustrative furniture and partitions in plan coordinates. Each piece is
// [x, z, width, depth, height, material, elevation] relative to the back left.
const pieces = [];
const block = (...args) => pieces.push(args);
const wall = (x, z, w, d) => block(x, z, w, d, 1.12, "wall");
const windowBay = (x, z, w, d) => {
  block(x, z, w, d, 0.22, "wall");
  block(x, z, w, d, 0.82, "glass", 0.22);
  block(x, z, w, d, 0.05, "trim", 1.04);
};

block(-0.24, -0.24, 12.48, 9.48, 0.34, "base", -0.36);
block(0, 0, 12, 9, 0.02, "floor", -0.02);
for (const z of [0, 8.84]) {
  for (const [x, width] of [[0, 1], [3.5, 2], [8, 1], [11, 1]]) wall(x, z, width, 0.16);
  for (const [x, width] of [[1, 2.5], [5.5, 2.5], [9, 2]]) windowBay(x, z, width, 0.16);
}
for (const x of [0, 11.84]) {
  wall(x, 0, 0.16, 2);
  windowBay(x, 2, 0.16, 2);
  wall(x, 4, 0.16, 2);
  windowBay(x, 6, 0.16, 2);
  wall(x, 8, 0.16, 1);
}
for (const x of [4.2, 8.1]) {
  wall(x, 0, 0.14, 4.3);
  wall(x, 5.5, 0.14, 3.5);
}
wall(0, 4.2, 3.1, 0.14);
wall(5.5, 4.2, 2.74, 0.14);
wall(9.3, 4.2, 2.7, 0.14);
wall(8.1, 5.5, 2.38, 0.14);

function bed(x, z) {
  block(x, z, 2.18, 2.65, 0.35, "wood");
  block(x, z, 2.18, 0.12, 0.8, "wood");
  block(x + 0.05, z + 0.13, 2.08, 2.44, 0.15, "linen", 0.35);
  for (const dx of [0.14, 1.16]) block(x + dx, z + 0.23, 0.87, 0.45, 0.13, "wall", 0.5);
  block(x + 0.04, z + 1.65, 2.1, 0.82, 0.04, "accent", 0.5);
  for (const dx of [-0.64, 2.29]) block(x + dx, z, 0.52, 0.52, 0.42, "wood");
}
bed(1, 0.38);
bed(8.91, 0.38);
// Kitchen counters, hob and island
block(4.38, 0.2, 3.68, 0.72, 0.62, "linen");
block(4.38, 0.92, 0.68, 2.1, 0.62, "linen");
block(5.92, 0.28, 0.9, 0.56, 0.03, "base", 0.62);
block(5.85, 2.22, 1.94, 0.86, 0.61, "wood");
for (const x of [6, 6.67, 7.34]) block(x, 3.2, 0.37, 0.37, 0.38, "accent");
// Lounge, dining table and study
block(0.7, 5.03, 3.05, 3.14, 0.03, "rug");
block(0.41, 5, 0.28, 3.37, 0.77, "linen");
for (const z of [5, 6.13, 7.26]) block(0.7, z, 0.82, 1.08, 0.43, "linen");
block(1.54, 7.26, 0.88, 1.08, 0.43, "linen");
block(2, 5.44, 0.81, 1.4, 0.32, "wood");
block(3.62, 5.8, 0.53, 2.13, 0.42, "wood");
block(5.46, 5.99, 1.34, 2.22, 0.56, "wood");
for (const x of [4.87, 6.94]) {
  for (const z of [6.14, 6.93, 7.72]) block(x, z, 0.46, 0.45, 0.36, "linen");
}
block(8.4, 5.71, 0.62, 2.75, 0.82, "wood");
block(9.58, 7.9, 2.04, 0.76, 0.6, "linen");
block(10.36, 7.16, 0.56, 0.6, 0.42, "accent");
export default pieces;
