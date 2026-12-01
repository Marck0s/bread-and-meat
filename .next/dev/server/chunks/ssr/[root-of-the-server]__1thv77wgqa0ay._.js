module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[project]/src/components/layout/BurgerPreloader.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BurgerPreloader",
    ()=>BurgerPreloader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cn.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
let hasCompletedInitialPreload = false;
const MIN_VISIBLE_MS = 1050;
const MAX_WAIT_MS = 2600;
const EXIT_DURATION_MS = 620;
function BurgerPreloader() {
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>hasCompletedInitialPreload ? "done" : "loading");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (hasCompletedInitialPreload) {
            setPhase("done");
            return;
        }
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
            hasCompletedInitialPreload = true;
            setPhase("done");
            return;
        }
        let cancelled = false;
        let exitTimer = 0;
        const mountedAt = performance.now();
        const triggerExit = ()=>{
            if (cancelled || hasCompletedInitialPreload) return;
            hasCompletedInitialPreload = true;
            setPhase("exiting");
            exitTimer = window.setTimeout(()=>{
                if (!cancelled) setPhase("done");
            }, EXIT_DURATION_MS);
        };
        const waitForHeroImage = ()=>new Promise((resolve)=>{
                const heroImg = document.querySelector(".hero__intro-bg");
                if (!heroImg || heroImg.complete) {
                    resolve();
                    return;
                }
                const done = ()=>{
                    heroImg.removeEventListener("load", done);
                    heroImg.removeEventListener("error", done);
                    resolve();
                };
                heroImg.addEventListener("load", done, {
                    once: true
                });
                heroImg.addEventListener("error", done, {
                    once: true
                });
            });
        const waitForWindowLoad = ()=>document.readyState === "complete" ? Promise.resolve() : new Promise((resolve)=>{
                window.addEventListener("load", ()=>resolve(), {
                    once: true
                });
            });
        const waitForFonts = ()=>document.fonts?.ready ? document.fonts.ready.then(()=>undefined) : Promise.resolve();
        const maxCapTimer = window.setTimeout(triggerExit, MAX_WAIT_MS);
        void Promise.all([
            waitForHeroImage(),
            waitForFonts(),
            waitForWindowLoad()
        ]).then(()=>{
            if (cancelled) return;
            const elapsed = performance.now() - mountedAt;
            const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed);
            window.setTimeout(triggerExit, remaining);
        });
        return ()=>{
            cancelled = true;
            window.clearTimeout(maxCapTimer);
            window.clearTimeout(exitTimer);
        };
    }, []);
    if (phase === "done") return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("burger-preloader", phase === "exiting" && "is-exiting"),
        role: "status",
        "aria-live": "polite",
        "aria-label": "Carregando Pão com Carne",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "burger-preloader__inner",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "burger-preloader__stage",
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: "burger-preloader__svg",
                        viewBox: "0 0 220 190",
                        fill: "none",
                        focusable: "false",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                className: "bp-layer bp-layer--shadow",
                                cx: "110",
                                cy: "168",
                                rx: "74",
                                ry: "10",
                                fill: "#0a0503",
                                opacity: "0.72"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                lineNumber: 107,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "bp-layer bp-layer--bun-bottom",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M44 138h132c0 16-14 25-34 25H78c-20 0-34-9-34-25Z",
                                        fill: "#c96e1d"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 119,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M44 138h132v6H44v-6Z",
                                        fill: "#e28d38"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 123,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M52 152c18 6 98 6 116 0",
                                        stroke: "#9a4b0e",
                                        strokeWidth: "3",
                                        strokeLinecap: "round",
                                        opacity: "0.55"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 127,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                lineNumber: 118,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "bp-layer bp-layer--patty",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                        x: "38",
                                        y: "114",
                                        width: "144",
                                        height: "27",
                                        rx: "13",
                                        fill: "#4a1d13"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 138,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                        x: "42",
                                        y: "117",
                                        width: "136",
                                        height: "9",
                                        rx: "4.5",
                                        fill: "#63291b",
                                        opacity: "0.75"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 139,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M56 128h14M88 131h18M124 127h20M156 132h10",
                                        stroke: "#2c0f09",
                                        strokeWidth: "3.5",
                                        strokeLinecap: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 140,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                lineNumber: 137,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "bp-layer bp-layer--cheese",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M39 113h142c2 0 3 3 1 5l-13 10c-3 2-7 1-9-2l-4-6-18 16c-4 3-10 3-13-1l-10-12-16 14c-4 3-10 3-13-1l-12-13-13 9c-4 2-9 1-11-3l-12-11c-1-2 0-5 1-5Z",
                                        fill: "#f6c445"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 150,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M48 116h124",
                                        stroke: "#ffe184",
                                        strokeWidth: "2.5",
                                        strokeLinecap: "round",
                                        opacity: "0.7"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 154,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                lineNumber: 149,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "bp-layer bp-layer--toppings",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                        x: "46",
                                        y: "102",
                                        width: "128",
                                        height: "12",
                                        rx: "6",
                                        fill: "#b3261e"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 165,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M46 105c12-6 24 4 36-2s24 5 38-1 24 5 36-1 18 3 22 4",
                                        stroke: "#4d7c3f",
                                        strokeWidth: "5.5",
                                        strokeLinecap: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 166,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "72",
                                        cy: "107",
                                        r: "2.2",
                                        fill: "#f6c445",
                                        opacity: "0.85"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 172,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "114",
                                        cy: "106",
                                        r: "2.2",
                                        fill: "#f6c445",
                                        opacity: "0.85"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 173,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "152",
                                        cy: "107",
                                        r: "2.2",
                                        fill: "#f6c445",
                                        opacity: "0.85"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 174,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                lineNumber: 164,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "bp-layer bp-layer--bun-top",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M42 101c2-36 30-56 68-56s66 20 68 56H42Z",
                                        fill: "#d47824"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 179,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M54 92c6-24 27-38 56-38 14 0 26 3 36 10",
                                        stroke: "#eca04f",
                                        strokeWidth: "6",
                                        strokeLinecap: "round",
                                        opacity: "0.48"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 183,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M44 97h132",
                                        stroke: "#9e4d0f",
                                        strokeWidth: "4",
                                        strokeLinecap: "round",
                                        opacity: "0.45"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 190,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                        cx: "80",
                                        cy: "64",
                                        rx: "4.2",
                                        ry: "2.2",
                                        transform: "rotate(-18 80 64)",
                                        fill: "#f7f0e2"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 192,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                        cx: "104",
                                        cy: "57",
                                        rx: "4.2",
                                        ry: "2.2",
                                        transform: "rotate(8 104 57)",
                                        fill: "#f7f0e2"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 193,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                        cx: "128",
                                        cy: "61",
                                        rx: "4.2",
                                        ry: "2.2",
                                        transform: "rotate(20 128 61)",
                                        fill: "#f7f0e2"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 194,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                        cx: "92",
                                        cy: "76",
                                        rx: "4",
                                        ry: "2",
                                        transform: "rotate(-8 92 76)",
                                        fill: "#f7f0e2"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 195,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                        cx: "118",
                                        cy: "74",
                                        rx: "4",
                                        ry: "2",
                                        transform: "rotate(14 118 74)",
                                        fill: "#f7f0e2"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 196,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                        cx: "144",
                                        cy: "76",
                                        rx: "4",
                                        ry: "2",
                                        transform: "rotate(26 144 76)",
                                        fill: "#f7f0e2"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 197,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                        cx: "68",
                                        cy: "80",
                                        rx: "3.8",
                                        ry: "2",
                                        transform: "rotate(-24 68 80)",
                                        fill: "#24120f",
                                        opacity: "0.7"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 198,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                                        cx: "134",
                                        cy: "83",
                                        rx: "3.8",
                                        ry: "2",
                                        transform: "rotate(16 134 83)",
                                        fill: "#24120f",
                                        opacity: "0.7"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 199,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                lineNumber: 178,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                className: "bp-steam",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        className: "bp-steam__wisp bp-steam__wisp--1",
                                        d: "M84 36c-5-8 5-14 0-22",
                                        stroke: "#f7f0e2",
                                        strokeWidth: "3",
                                        strokeLinecap: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 204,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        className: "bp-steam__wisp bp-steam__wisp--2",
                                        d: "M110 32c-5-9 5-16 0-24",
                                        stroke: "#f6c445",
                                        strokeWidth: "3",
                                        strokeLinecap: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 211,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        className: "bp-steam__wisp bp-steam__wisp--3",
                                        d: "M136 36c-5-8 5-14 0-22",
                                        stroke: "#f7f0e2",
                                        strokeWidth: "3",
                                        strokeLinecap: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                        lineNumber: 218,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                                lineNumber: 203,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                    lineNumber: 99,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "burger-preloader__brand",
                    children: [
                        "Pão ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            children: "com"
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                            lineNumber: 230,
                            columnNumber: 15
                        }, this),
                        " Carne"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                    lineNumber: 229,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "burger-preloader__bar",
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "burger-preloader__bar-fill"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                        lineNumber: 233,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                    lineNumber: 232,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "burger-preloader__label",
                    children: "Montando na chapa…"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
                    lineNumber: 235,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
            lineNumber: 98,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/BurgerPreloader.tsx",
        lineNumber: 92,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/layout/PointerEffects.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PointerEffects",
    ()=>PointerEffects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$gsap$2d$scroll$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/gsap-scroll.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
function PointerEffects() {
    const ringRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const ring = ringRef.current;
        if (!ring) return;
        const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
        const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!finePointer || reducedMotion) return;
        let cancelled = false;
        let cleanup = null;
        void (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$gsap$2d$scroll$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["loadGsapScroll"])().then(({ gsap })=>{
            if (cancelled) return;
            const moveX = gsap.quickTo(ring, "x", {
                duration: 0.24,
                ease: "power3.out"
            });
            const moveY = gsap.quickTo(ring, "y", {
                duration: 0.24,
                ease: "power3.out"
            });
            let visible = false;
            let activeMagnet = null;
            const releaseMagnet = ()=>{
                if (!activeMagnet) return;
                const target = activeMagnet;
                activeMagnet = null;
                gsap.to(target, {
                    x: 0,
                    y: 0,
                    duration: 0.55,
                    ease: "elastic.out(1, 0.5)",
                    overwrite: "auto",
                    onComplete: ()=>{
                        gsap.set(target, {
                            clearProps: "transform"
                        });
                    }
                });
            };
            const onMove = (event)=>{
                if (event.pointerType !== "mouse") return;
                if (!visible) {
                    visible = true;
                    gsap.set(ring, {
                        x: event.clientX,
                        y: event.clientY
                    });
                    ring.dataset.visible = "true";
                } else {
                    moveX(event.clientX);
                    moveY(event.clientY);
                }
                const target = event.target instanceof Element ? event.target : null;
                const magnet = target?.closest(".btn") ?? null;
                if (magnet) {
                    if (activeMagnet && activeMagnet !== magnet) releaseMagnet();
                    activeMagnet = magnet;
                    const rect = magnet.getBoundingClientRect();
                    const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
                    const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
                    gsap.to(magnet, {
                        x: Math.max(-7, Math.min(7, relX * 7)),
                        y: Math.max(-5, Math.min(5, relY * 5)),
                        duration: 0.26,
                        ease: "power3.out",
                        overwrite: "auto"
                    });
                    ring.dataset.state = "interactive";
                    return;
                }
                if (activeMagnet) releaseMagnet();
                if (target?.closest("a, button, [role='tab']")) {
                    ring.dataset.state = "interactive";
                } else if (target?.closest(".gallery-card, .story-photo, .story-bento__lead")) {
                    ring.dataset.state = "media";
                } else {
                    ring.dataset.state = "default";
                }
            };
            const onLeave = ()=>{
                visible = false;
                delete ring.dataset.visible;
                ring.dataset.state = "default";
                releaseMagnet();
            };
            const onDown = ()=>{
                ring.dataset.pressed = "true";
            };
            const onUp = ()=>{
                delete ring.dataset.pressed;
            };
            window.addEventListener("pointermove", onMove, {
                passive: true
            });
            document.documentElement.addEventListener("pointerleave", onLeave);
            window.addEventListener("pointerdown", onDown, {
                passive: true
            });
            window.addEventListener("pointerup", onUp, {
                passive: true
            });
            cleanup = ()=>{
                window.removeEventListener("pointermove", onMove);
                document.documentElement.removeEventListener("pointerleave", onLeave);
                window.removeEventListener("pointerdown", onDown);
                window.removeEventListener("pointerup", onUp);
                releaseMagnet();
            };
        }).catch((error)=>{
            if (!cancelled) console.error("Não foi possível iniciar as interações de ponteiro.", error);
        });
        return ()=>{
            cancelled = true;
            cleanup?.();
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ringRef,
        "aria-hidden": "true",
        className: "cursor-follower",
        "data-state": "default"
    }, void 0, false, {
        fileName: "[project]/src/components/layout/PointerEffects.tsx",
        lineNumber: 132,
        columnNumber: 10
    }, this);
}
}),
"[project]/src/components/layout/SmoothScroll.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SmoothScroll",
    ()=>SmoothScroll
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$gsap$2d$scroll$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/gsap-scroll.ts [app-ssr] (ecmascript)");
"use client";
;
;
function SmoothScroll() {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) return;
        let disposed = false;
        let cleanup = null;
        void Promise.all([
            __turbopack_context__.A("[project]/node_modules/lenis/dist/lenis.mjs [app-ssr] (ecmascript, async loader)"),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$gsap$2d$scroll$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["loadGsapScroll"])()
        ]).then(([{ default: Lenis }, { gsap, ScrollTrigger }])=>{
            if (disposed) return;
            const lenis = new Lenis({
                autoRaf: false,
                lerp: 0.1,
                wheelMultiplier: 0.95,
                anchors: {
                    offset: -80
                }
            });
            const onTick = (time)=>lenis.raf(time * 1000);
            lenis.on("scroll", ScrollTrigger.update);
            gsap.ticker.add(onTick);
            gsap.ticker.lagSmoothing(0);
            cleanup = ()=>{
                gsap.ticker.remove(onTick);
                lenis.off("scroll", ScrollTrigger.update);
                lenis.destroy();
            };
        }).catch((error)=>{
            if (!disposed) console.error("Não foi possível iniciar o scroll suave.", error);
        });
        return ()=>{
            disposed = true;
            cleanup?.();
        };
    }, []);
    return null;
}
}),
"[project]/src/lib/cn.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
function cn(...parts) {
    return parts.filter(Boolean).join(" ");
}
}),
"[project]/src/lib/gsap-scroll.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "loadGsapScroll",
    ()=>loadGsapScroll
]);
let cachedBundle = null;
let bundlePromise = null;
function loadGsapScroll() {
    if (cachedBundle) return Promise.resolve(cachedBundle);
    if (!bundlePromise) {
        bundlePromise = (async ()=>{
            const [gsapModule, scrollTriggerModule] = await Promise.all([
                __turbopack_context__.A("[project]/node_modules/gsap/index.js [app-ssr] (ecmascript, async loader)"),
                __turbopack_context__.A("[project]/node_modules/gsap/ScrollTrigger.js [app-ssr] (ecmascript, async loader)")
            ]);
            const gsap = gsapModule.gsap;
            const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
            gsap.registerPlugin(ScrollTrigger);
            ScrollTrigger.config({
                ignoreMobileResize: true
            });
            cachedBundle = {
                gsap,
                ScrollTrigger
            };
            return cachedBundle;
        })().catch((error)=>{
            bundlePromise = null;
            throw error;
        });
    }
    return bundlePromise;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1thv77wgqa0ay._.js.map