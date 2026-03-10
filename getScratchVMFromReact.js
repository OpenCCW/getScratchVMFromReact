(() => {
    function search(rootElem) {
        try {
            if (!rootElem) return;
            const rootKey = Object.keys(rootElem).find(k => k.startsWith("__reactContainer"))
            if (!rootKey) return;
            const root = rootElem[rootKey];
            if (typeof root != "object" || !root) return;
            const ignoreObj = new Set();
            function search(obj) {
                ignoreObj.add(obj);
                if (typeof obj.getState == "function") {
                    const r = obj.getState()?.scratchGui?.vm;
                    if (typeof r == "object" && r) return r;
                }
                for (const name in obj) {
                    if (name !== "getState" && Object.prototype.hasOwnProperty.call(obj, name)) {
                        const value = obj[name]
                        if (typeof value == "object" && value && !ignoreObj.has(value)) {
                            const r = search(value);
                            if (r) return r;
                        }
                    }
                }
            }
            return search(root);
        } catch (e) {
            window?.console?.error?.(e)
        }
    }

    // www.ccw.site
    // codingclip.com
    // turbowarp.org
    const elem = document.querySelector("#root,#__next,#app")
    let r = search(elem)
    if (r) return r;

    const ignoreElem = new Set()
    ignoreElem.add(elem)

    // gitblock.cn
    // aerfaying.com
    for (const elem of document.body.children) {
        if (ignoreElem.has(elem)) continue;
        r = search(elem)
        if (r) return r;
        ignoreElem.add(elem)
    }

    // Unknown
    const tw = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT)
    while (tw.nextNode()) {
        if (ignoreElem.has(tw.currentNode)) continue;
        r = search(tw.currentNode)
        if (r) return r;
        ignoreElem.add(tw.currentNode)
    }

    // undefined:
    // world.xiaomawang.com
})()
