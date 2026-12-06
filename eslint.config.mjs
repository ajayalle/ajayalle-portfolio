const browserGlobals = {
  "window": "readonly",
  "document": "readonly",
  "console": "readonly",
  "fetch": "readonly",
  "AbortController": "readonly",
  "IntersectionObserver": "readonly",
  "requestAnimationFrame": "readonly",
  "cancelAnimationFrame": "readonly",
  "setTimeout": "readonly",
  "clearTimeout": "readonly",
  "setInterval": "readonly",
  "clearInterval": "readonly",
  "FormData": "readonly",
  "alert": "readonly",
  "URL": "readonly",
  "URLSearchParams": "readonly",
  "navigator": "readonly",
  "location": "readonly",
  "performance": "readonly",
  "Image": "readonly",
  "matchMedia": "readonly",
  "Event": "readonly",
  "CustomEvent": "readonly",
  "HTMLElement": "readonly",
  "localStorage": "readonly",
  "sessionStorage": "readonly",
  "history": "readonly"
};
const correctnessRules = {"no-undef":"error","no-unreachable":"error","no-dupe-keys":"error","no-duplicate-case":"error","no-constant-condition":["error",{"checkLoops":false}],"no-invalid-regexp":"error"};
export default [
  {ignores:["ci/node_modules/**"]},
  {files:["portfolio.js","analytics.js","contact.js"],languageOptions:{ecmaVersion:"latest",sourceType:"script",globals:browserGlobals},rules:correctnessRules},
  {files:["tests/*.test.cjs"],languageOptions:{ecmaVersion:"latest",sourceType:"commonjs",globals:{...browserGlobals,require:"readonly",__dirname:"readonly",module:"readonly",exports:"readonly",process:"readonly",Buffer:"readonly"}},rules:correctnessRules}
];
