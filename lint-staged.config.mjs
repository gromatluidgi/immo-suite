export default {
  "*.{js,jsx,ts,tsx,mjs,cjs,json,jsonc,css}": "biome check --write",
  "*.{js,jsx,ts,tsx,mjs,cjs,json,jsonc,css,md,mdx,yml,yaml,toml,sql,sh,html,xml,svg,txt,env,example,gitignore,npmrc}":
    "secretlint",
};
