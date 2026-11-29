// GitHub Pages may answer /x with the x/ directory instead of x.html when both exist (e.g. /toxicornot and
// /toxicornot/privacypolicy), so give such directories an index.html copy of x.html.
import {copyFileSync, existsSync, readdirSync, statSync} from "node:fs";
import {join} from "node:path";

function walk(dir) {
    for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (!statSync(path).isDirectory()) continue;
        const page = `${path}.html`;
        const index = join(path, "index.html");
        if (existsSync(page) && !existsSync(index)) copyFileSync(page, index);
        walk(path);
    }
}

walk("out");
