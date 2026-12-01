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

//# sourceMappingURL=%5Broot-of-the-server%5D__195bl2cucyvf8._.js.map