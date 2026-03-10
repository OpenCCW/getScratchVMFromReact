import fs from 'fs'
import { minify_sync } from "terser";

for (const filename of fs.readdirSync('.')) {
    if (!filename.endsWith('.js') || filename.endsWith('.min.js')) continue;
    const code = fs.readFileSync(filename).toString()
    const result = minify_sync({ [filename]: code }, {
        module: false,
        format: {
            wrap_iife: false,
        },
    })
    fs.writeFileSync(
        filename.replace(/\.js$/i, '.min.js'),
        result.code.replace(/;?\s*$/, '')
    )
}
