const path = require("path");
const fs = require("fs");

const themeDir = path.join(__dirname, "../..");
const projectDir = path.join(themeDir, "../..");

// Resolve @import paths against the theme and project folders only.
// The default resolver walks up to the drive root looking for node_modules,
// which Hugo's Node permission sandbox (security.node.permissions) blocks.
function resolveImport(id) {
  for (const base of [themeDir, projectDir]) {
    for (const ext of ["", ".css"]) {
      const file = path.join(base, id + ext);
      if (fs.existsSync(file) && fs.statSync(file).isFile()) return file;
    }
  }
  return id;
}

module.exports = {
  plugins: [
    require("postcss-import")({
      path: [themeDir],
      resolve: resolveImport,
    }),
    require("tailwindcss")(themeDir + "/assets/css/tailwind.config.js"),
    require("autoprefixer")({
      path: [themeDir],
    }),
  ],
};
