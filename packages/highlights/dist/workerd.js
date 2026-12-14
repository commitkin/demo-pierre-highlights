import { StreamTokenizer, codeToHtml, codeToTokens, createHighlighter, init, isSupportedLanguage } from "./highlighter.js";
import { LiveTokenizer, tokenNames } from "./live.js";
import "./index.js";
import wasmModule from "./highlights.wasm";
// lib/workerd.ts
init(wasmModule);
export { LiveTokenizer, StreamTokenizer, codeToHtml, codeToTokens, createHighlighter, init, isSupportedLanguage, tokenNames };

//# sourceMappingURL=workerd.js.map