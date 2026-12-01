(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/layout/Header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$InstagramIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/InstagramIcon.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useActiveSection$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useActiveSection.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$images$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/images.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cn.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
const IDS = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NAV_ITEMS"].filter((item)=>item.id !== "cardapio").map(_c = (item)=>item.id);
_c1 = IDS;
function Header() {
    _s();
    const [menuOpen, setMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const active = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useActiveSection$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useActiveSection"])(IDS);
    const isHome = pathname === "/";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            const updateScrollState = {
                "Header.useEffect.updateScrollState": ()=>setScrolled(window.scrollY > 36)
            }["Header.useEffect.updateScrollState"];
            updateScrollState();
            window.addEventListener("scroll", updateScrollState, {
                passive: true
            });
            return ({
                "Header.useEffect": ()=>window.removeEventListener("scroll", updateScrollState)
            })["Header.useEffect"];
        }
    }["Header.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Header.useEffect": ()=>{
            if (!menuOpen) return;
            const closeOnEscape = {
                "Header.useEffect.closeOnEscape": (event)=>{
                    if (event.key === "Escape") setMenuOpen(false);
                }
            }["Header.useEffect.closeOnEscape"];
            window.addEventListener("keydown", closeOnEscape);
            return ({
                "Header.useEffect": ()=>window.removeEventListener("keydown", closeOnEscape)
            })["Header.useEffect"];
        }
    }["Header.useEffect"], [
        menuOpen
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `site-header${scrolled || !isHome ? " is-scrolled" : ""}${menuOpen ? " menu-is-open" : ""}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            "aria-label": "Principal",
            className: "site-header__nav",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: isHome ? "#inicio" : "/",
                    "aria-label": "Pão com Carne — início",
                    className: "site-header__brand",
                    onClick: ()=>setMenuOpen(false),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                            src: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$images$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IMG"].logo.src,
                            alt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$images$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IMG"].logo.alt,
                            width: 52,
                            height: 52,
                            priority: true,
                            className: "h-12 w-12 rounded-full ring-2 ring-cream sm:h-[52px] sm:w-[52px]"
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "site-header__wordmark",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Pão"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 43,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    children: "com "
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 44,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Carne"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 45,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 42,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/Header.tsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "site-header__toggle",
                    "aria-expanded": menuOpen,
                    "aria-controls": "primary-links",
                    "aria-label": menuOpen ? "Fechar menu" : "Abrir menu",
                    onClick: ()=>setMenuOpen((open)=>!open),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "site-header__toggle-icon",
                        children: menuOpen ? "×" : "☰"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/Header.tsx",
                    lineNumber: 48,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    id: "primary-links",
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("site-header__links", menuOpen && "is-open"),
                    children: [
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NAV_ITEMS"].map((item)=>{
                            const href = item.id === "cardapio" ? item.href : isHome ? `#${item.id}` : `/#${item.id}`;
                            const current = item.id === "cardapio" ? pathname === "/cardapio" : isHome && active === item.id;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: href,
                                    "aria-current": current ? "page" : undefined,
                                    onClick: ()=>setMenuOpen(false),
                                    className: "site-header__link",
                                    children: item.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 75,
                                    columnNumber: 17
                                }, this)
                            }, item.id, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 74,
                                columnNumber: 15
                            }, this);
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INSTAGRAM_URL"],
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "aria-label": "Instagram da Pão com Carne",
                                className: "site-header__social-link",
                                onClick: ()=>setMenuOpen(false),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$InstagramIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InstagramIcon"], {}, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 95,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 87,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 86,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/Header.tsx",
                    lineNumber: 58,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IFOOD_URL"],
                    small: true,
                    className: "site-header__order",
                    children: "Pedir agora"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/Header.tsx",
                    lineNumber: 99,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/layout/Header.tsx",
            lineNumber: 39,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/Header.tsx",
        lineNumber: 38,
        columnNumber: 5
    }, this);
}
_s(Header, "5ExH4UlVrxHehje1aYX1ugbCqeI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useActiveSection$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useActiveSection"]
    ];
});
_c2 = Header;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, 'IDS$NAV_ITEMS.filter((item) => item.id !== "cardapio").map');
__turbopack_context__.k.register(_c1, "IDS");
__turbopack_context__.k.register(_c2, "Header");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/sections/Menu.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Menu",
    ()=>Menu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Photo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Photo.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$WordReveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/WordReveal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$menu$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/menu.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cn.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
function moveTabFocus(event) {
    const tabs = Array.from(event.currentTarget.parentElement?.querySelectorAll('[role="tab"]') ?? []);
    const currentIndex = tabs.indexOf(event.currentTarget);
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    tabs[nextIndex]?.focus();
    tabs[nextIndex]?.click();
}
function Pane({ cat }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "tabpanel",
        id: `pane-${cat.id}`,
        "aria-labelledby": `tab-${cat.id}`,
        tabIndex: 0,
        className: "grid animate-[fadeUp_.6s_var(--ease)_both] gap-7 md:grid-cols-[.72fr_1.28fr] lg:gap-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "h-fit border-l-[5px] border-brand bg-mustard p-5 sm:p-7",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brand",
                        children: "Pão com Carne"
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/Menu.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-[clamp(25px,3vw,38px)] leading-tight text-ink",
                        children: cat.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/Menu.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    cat.note && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mb-0 mt-3 text-sm leading-relaxed text-ink/80",
                        children: cat.note
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/Menu.tsx",
                        lineNumber: 32,
                        columnNumber: 22
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/Menu.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    cat.items.map((it, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                animationDelay: `${i * 70}ms`
                            },
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("animate-[fadeUp_.6s_var(--ease)_both] grid grid-cols-[1fr_auto] items-start gap-x-4 border-b border-ink/25 py-5 transition-[padding] duration-300 hover:pl-2", it.photo && "grid-cols-[72px_1fr_auto] sm:grid-cols-[88px_1fr_auto]"),
                            children: [
                                it.photo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative row-span-2 aspect-square w-[72px] overflow-hidden border-2 border-ink sm:w-[88px]",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Photo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Photo"], {
                                        name: it.photo,
                                        sizes: "88px",
                                        alt: it.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/Menu.tsx",
                                        lineNumber: 45,
                                        columnNumber: 123
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Menu.tsx",
                                    lineNumber: 45,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                    className: "m-0 self-center text-[clamp(17px,2vw,24px)] leading-tight",
                                    children: it.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Menu.tsx",
                                    lineNumber: 47,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "self-center whitespace-nowrap font-display text-lg text-brand sm:text-xl",
                                    children: [
                                        "R$ ",
                                        it.price
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/sections/Menu.tsx",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, this),
                                it.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("col-start-1 m-0 mt-1 text-sm leading-relaxed text-ink/75", it.photo && "col-start-2"),
                                    children: it.description
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Menu.tsx",
                                    lineNumber: 49,
                                    columnNumber: 32
                                }, this)
                            ]
                        }, it.name, true, {
                            fileName: "[project]/src/components/sections/Menu.tsx",
                            lineNumber: 36,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IFOOD_URL"],
                        small: true,
                        className: "mt-6",
                        children: "Pedir pelo iFood"
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/Menu.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/Menu.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/sections/Menu.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
_c = Pane;
function Menu() {
    _s();
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$menu$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MENU"][0].id);
    const cat = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$menu$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MENU"].find((c)=>c.id === active) ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$menu$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MENU"][0];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "cardapio",
        "aria-labelledby": "menu-title",
        className: "menu-section relative scroll-mt-20 overflow-clip px-4 py-16 sm:px-10 md:py-24 lg:px-14",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative z-10 mx-auto max-w-[1200px]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "section-eyebrow",
                    children: "Feito na casa, servido com vontade"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Menu.tsx",
                    lineNumber: 64,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$WordReveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WordReveal"], {
                    id: "menu-title",
                    text: "Cardápio completo",
                    className: "section-title"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Menu.tsx",
                    lineNumber: 65,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-4 max-w-[55ch] text-ink/80",
                    children: "Escolha uma categoria para encontrar seu próximo favorito."
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Menu.tsx",
                    lineNumber: 66,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    role: "tablist",
                    "aria-label": "Categorias do cardápio",
                    className: "menu-tabs my-8 flex gap-2.5 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$menu$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MENU"].map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            id: `tab-${c.id}`,
                            role: "tab",
                            "aria-selected": c.id === active,
                            tabIndex: c.id === active ? 0 : -1,
                            "aria-controls": `pane-${c.id}`,
                            onClick: ()=>setActive(c.id),
                            onKeyDown: moveTabFocus,
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("shrink-0 cursor-pointer rounded-[4px] border-2 border-ink px-4 py-2.5 font-body text-sm font-semibold transition-colors hover:bg-mustard sm:text-base", c.id === active && "bg-ink text-cream hover:bg-ink"),
                            children: c.tab
                        }, c.id, false, {
                            fileName: "[project]/src/components/sections/Menu.tsx",
                            lineNumber: 69,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Menu.tsx",
                    lineNumber: 67,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "border-[3px] border-ink bg-cream p-4 shadow-hard sm:p-7 lg:p-9",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Pane, {
                        cat: cat
                    }, cat.id, false, {
                        fileName: "[project]/src/components/sections/Menu.tsx",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Menu.tsx",
                    lineNumber: 87,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/sections/Menu.tsx",
            lineNumber: 63,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/Menu.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
_s(Menu, "+I4O9RAub5tqltHUM4ToCKzyhCY=");
_c1 = Menu;
var _c, _c1;
__turbopack_context__.k.register(_c, "Pane");
__turbopack_context__.k.register(_c1, "Menu");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/Button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cn.ts [app-client] (ecmascript)");
;
;
const variants = {
    yellow: "btn-yellow",
    dark: "btn-dark",
    ghost: "btn-ghost"
};
function Button({ href, variant = "yellow", small, className, children, ...rest }) {
    const external = /^https?:/.test(href);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: href,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("btn", variants[variant], small && "btn-sm", className),
        ...external ? {
            target: "_blank",
            rel: "noopener noreferrer"
        } : {},
        ...rest,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Button.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_c = Button;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/InstagramIcon.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InstagramIcon",
    ()=>InstagramIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function InstagramIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        "aria-hidden": "true",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "3",
                y: "3",
                width: "18",
                height: "18",
                rx: "5"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/InstagramIcon.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "4"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/InstagramIcon.tsx",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "17.5",
                cy: "6.5",
                r: ".75",
                fill: "currentColor",
                stroke: "none"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/InstagramIcon.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/InstagramIcon.tsx",
        lineNumber: 3,
        columnNumber: 5
    }, this);
}
_c = InstagramIcon;
var _c;
__turbopack_context__.k.register(_c, "InstagramIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/Photo.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Photo",
    ()=>Photo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$images$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/images.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cn.ts [app-client] (ecmascript)");
;
;
;
;
function Photo({ name, sizes = "(max-width: 768px) 100vw, 50vw", className, priority, alt, quality }) {
    const { src, alt: defaultAlt } = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$images$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IMG"][name];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
        src: src,
        alt: alt ?? defaultAlt,
        fill: true,
        sizes: sizes,
        priority: priority,
        quality: quality,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("object-cover", className)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Photo.tsx",
        lineNumber: 17,
        columnNumber: 10
    }, this);
}
_c = Photo;
var _c;
__turbopack_context__.k.register(_c, "Photo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/WordReveal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WordReveal",
    ()=>WordReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useInView$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useInView.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/cn.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function WordReveal({ text, as: Tag = "h2", id, className, step = 70 }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const seen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useInView$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"])(ref, {
        threshold: 0.2
    });
    const words = text.trim().split(/\s+/);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Tag, {
        ref: ref,
        id: id,
        "aria-label": text,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(className, seen && "is-in"),
        children: words.map((w, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "palavra-mask",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "palavra",
                            style: {
                                transitionDelay: `${i * step}ms`
                            },
                            children: w
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/WordReveal.tsx",
                            lineNumber: 29,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/WordReveal.tsx",
                        lineNumber: 28,
                        columnNumber: 11
                    }, this),
                    i < words.length - 1 ? " " : null
                ]
            }, `${w}-${i}`, true, {
                fileName: "[project]/src/components/ui/WordReveal.tsx",
                lineNumber: 27,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/ui/WordReveal.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_s(WordReveal, "RGm5zGIM/JgMfeQdpRgz8y+bqUY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useInView$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"]
    ];
});
_c = WordReveal;
var _c;
__turbopack_context__.k.register(_c, "WordReveal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/menu.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FEATURED_NAMES",
    ()=>FEATURED_NAMES,
    "MENU",
    ()=>MENU,
    "findItem",
    ()=>findItem
]);
const MENU = [
    {
        id: "smash",
        tab: "Smashs",
        title: "Burgers Smash",
        note: "*Para tostar nosso pão, utilizamos parte de gordura suína. Em caso de restrição, por favor nos avise!",
        items: [
            {
                name: "Fake Smash",
                price: 37,
                photo: "doubleFake",
                description: "Pão branco, 2 smashs de carne bovina de 90g, cheddar, alface, cebola e molho fake."
            },
            {
                name: "Quarteirola",
                price: 37,
                photo: "quarteirola",
                description: "Pão com gergelim, 2 smashs de carne bovina de 90g, queijo cheddar e prato, cebola, picles e molho quarteirola."
            }
        ]
    },
    {
        id: "burgers",
        tab: "Burgers 180g",
        title: "Burgers 180g",
        items: [
            {
                name: "Cheese Bacon",
                price: 40,
                description: "180g de carne bovina, queijo, bacon e cebola caramelizada."
            },
            {
                name: "Cheese Burger",
                price: 32,
                description: "180g de carne bovina e queijo."
            },
            {
                name: "Cheese Salada",
                price: 36,
                description: "180g de carne bovina, queijo, alface e tomate."
            },
            {
                name: "Hambúrguer",
                price: 29,
                description: "180g de carne bovina."
            },
            {
                name: "Especial",
                price: 42,
                photo: "especial",
                description: "180g de carne bovina, pão de batata, maionese de páprica, cebola roxa, bacon, american cheese e picles."
            }
        ]
    },
    {
        id: "chimichurri",
        tab: "Família Chimichurri",
        title: "Família Chimichurri",
        highlight: true,
        note: "Maionese de chimichurri em cada um deles.",
        items: [
            {
                name: "Chimichicken Jr.",
                price: 36,
                photo: "chimichickenJr",
                description: "Pão de gergelim, empanado de frango de aproximadamente 100g, maionese de chimichurri e alface slice."
            },
            {
                name: "Meu Mano Chimichurri",
                price: 42,
                photo: "meuMano",
                description: "180g de carne bovina, pão de gergelim, queijo prato, maionese de chimichurri, bacon, cebola e tomate grelhado."
            },
            {
                name: "Chimibacon",
                price: 42,
                photo: "chimibacon",
                description: "Antigo “Especial 8 anos”. Pão de gergelim, carne 180g, cheddar, maionese de chimichurri, cebola caramelizada e bacon em cubos."
            }
        ]
    },
    {
        id: "vegetariano",
        tab: "Vegetariano",
        title: "Vegetariano",
        items: [
            {
                name: "Pão sem Carne",
                price: 41,
                description: "Burger vegetal à base de soja, pão de gergelim, american cheese, sweet picles, cebola picada, tomate, alface e molho especial."
            }
        ]
    },
    {
        id: "entradas",
        tab: "Entradas",
        title: "Entradas",
        items: [
            {
                name: "Fritas grande",
                price: 24
            },
            {
                name: "Fritas pequena",
                price: 16
            },
            {
                name: "Batata da Casa",
                price: 39,
                photo: "batataDaCasa",
                description: "Molho de queijo feito por nós, bacon picado, parmesão e cebolinha."
            },
            {
                name: "Nuggets",
                price: 27,
                description: "10 unidades. Acompanha maionese."
            },
            {
                name: "Almofadas de queijo gouda",
                price: 35,
                photo: "almofadasDeQueijo",
                description: "10 unidades. Acompanha molho caseiro de tomate."
            }
        ]
    },
    {
        id: "extras",
        tab: "Extras",
        title: "Extras",
        note: "Maionese livre! Na loja, querendo mais, é só pedir.",
        items: [
            {
                name: "Bacon",
                price: 7
            },
            {
                name: "Salada",
                price: 5
            },
            {
                name: "Cebola caramelizada",
                price: 3
            },
            {
                name: "Picles",
                price: 3
            },
            {
                name: "Molho fake",
                price: 5
            },
            {
                name: "Cebola roxa",
                price: 3
            },
            {
                name: "Tomate grelhado",
                price: 4
            },
            {
                name: "Queijo extra",
                price: 5
            },
            {
                name: "Cebola grelhada",
                price: 4
            }
        ]
    }
];
const FEATURED_NAMES = [
    "Chimibacon",
    "Fake Smash",
    "Batata da Casa"
];
function findItem(name) {
    for (const c of MENU)for (const i of c.items)if (i.name === name) return i;
    return undefined;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useActiveSection.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useActiveSection",
    ()=>useActiveSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useActiveSection(ids) {
    _s();
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useActiveSection.useEffect": ()=>{
            const io = new IntersectionObserver({
                "useActiveSection.useEffect": (entries)=>{
                    for (const e of entries){
                        if (e.isIntersecting) setActive(e.target.id);
                        else setActive({
                            "useActiveSection.useEffect": (cur)=>cur === e.target.id ? null : cur
                        }["useActiveSection.useEffect"]);
                    }
                }
            }["useActiveSection.useEffect"], {
                threshold: 0.35
            });
            ids.forEach({
                "useActiveSection.useEffect": (id)=>{
                    const el = document.getElementById(id);
                    if (el) io.observe(el);
                }
            }["useActiveSection.useEffect"]);
            return ({
                "useActiveSection.useEffect": ()=>io.disconnect()
            })["useActiveSection.useEffect"];
        }
    }["useActiveSection.useEffect"], [
        ids
    ]);
    return active;
}
_s(useActiveSection, "cnMA7qi9VxQhxvpOEuyqrb1Zk7E=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useInView.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useInView",
    ()=>useInView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useInView(ref, { threshold = 0.15, rootMargin = "0px 0px -6% 0px" } = {}) {
    _s();
    const [seen, setSeen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useInView.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            if (typeof IntersectionObserver === "undefined") {
                setSeen(true);
                return;
            }
            const io = new IntersectionObserver({
                "useInView.useEffect": ([entry])=>{
                    if (entry.isIntersecting) {
                        setSeen(true);
                        io.disconnect();
                    }
                }
            }["useInView.useEffect"], {
                threshold,
                rootMargin
            });
            io.observe(el);
            return ({
                "useInView.useEffect": ()=>io.disconnect()
            })["useInView.useEffect"];
        }
    }["useInView.useEffect"], [
        ref,
        threshold,
        rootMargin
    ]);
    return seen;
}
_s(useInView, "aV+fAvnUHvWbCD/jDbgmeV6OHWI=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/cn.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
function cn(...parts) {
    return parts.filter(Boolean).join(" ");
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/config.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GOOGLE_REVIEW_URL",
    ()=>GOOGLE_REVIEW_URL,
    "IFOOD_URL",
    ()=>IFOOD_URL,
    "INSTAGRAM_URL",
    ()=>INSTAGRAM_URL,
    "MAPS_DIRECTIONS_URL",
    ()=>MAPS_DIRECTIONS_URL,
    "MAPS_EMBED_URL",
    ()=>MAPS_EMBED_URL,
    "MENU_URL",
    ()=>MENU_URL,
    "NAV_ITEMS",
    ()=>NAV_ITEMS,
    "SITE",
    ()=>SITE,
    "WHATSAPP_URL",
    ()=>WHATSAPP_URL
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const SITE = {
    name: "Pão com Carne Hamburgueria",
    tagline: "Sem frescura. Com qualidade.",
    address: [
        "Rua Bandeira Paulista, 478",
        "Itaim Bibi, São Paulo — SP",
        "CEP 04532-002"
    ]
};
const MENU_URL = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_MENU_URL || "/cardapio";
const IFOOD_URL = "https://www.ifood.com.br/delivery/sao-paulo-sp/pao-com-carne-hamburgueria---itaim-bibi-itaim-bibi/7fc14644-0dfb-47b6-bc71-ad54b5409da8";
const WHATSAPP_URL = "https://wa.me/5511945421719?text=" + encodeURIComponent("Olá! Acessei o site da Pão com Carne e gostaria de mais informações.");
const INSTAGRAM_URL = "https://www.instagram.com/paocomcarne_hamburgueria/";
const MAPS_DIRECTIONS_URL = "https://www.google.com/maps/dir/?api=1&destination=Rua%20Bandeira%20Paulista%2C%20478%2C%20Itaim%20Bibi%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004532-002";
const MAPS_EMBED_URL = "https://www.google.com/maps?q=Rua+Bandeira+Paulista,+478,+Itaim+Bibi,+S%C3%A3o+Paulo+-+SP,+04532-002&output=embed";
const GOOGLE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJPRm_I1xXzpQRyhYhYx89jo4";
const NAV_ITEMS = [
    {
        id: "historia",
        label: "História"
    },
    {
        id: "cardapio",
        label: "Cardápio",
        href: MENU_URL
    },
    {
        id: "avaliacoes",
        label: "Avaliações"
    },
    {
        id: "local",
        label: "Onde fica"
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/images.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "IMG",
    ()=>IMG
]);
const IMG = {
    logo: {
        src: "/images/logo.jpg",
        alt: "Pão com Carne Hamburgueria"
    },
    burgerNaMao: {
        src: "/images/burger-na-mao.jpg",
        alt: "Hambúrguer com bacon e queijo derretido, segurado com a mão, com fritas ao fundo"
    },
    burgerCesta: {
        src: "/images/burger-cesta.jpg",
        alt: "Hambúrguer com cheddar, cebola e picles ao lado de fritas"
    },
    burgersDeCima: {
        src: "/images/burgers-de-cima.jpg",
        alt: "Quatro hambúrgueres em cestas com fritas, vistos de cima"
    },
    burgerCogumelos: {
        src: "/images/burger-cogumelos.jpg",
        alt: "Hambúrguer com molho cremoso, cogumelos e bacon"
    },
    entradas: {
        src: "/images/entradas.jpg",
        alt: "Fritas, nuggets e almofadas de queijo em cestas, com um copo de bebida"
    },
    cheesecake: {
        src: "/images/cheesecake.jpg",
        alt: "Fatia de cheesecake com calda de caramelo"
    },
    especial: {
        src: "/images/especial.jpg",
        alt: "Hambúrguer com molho laranja, bacon, cebola roxa, picles e queijo"
    },
    quarteirola: {
        src: "/menu/quarteirola.png",
        alt: "Hambúrguer smash duplo com cheddar, picles e molho, segurado com as duas mãos"
    },
    chimibacon: {
        src: "/images/chimibacon.jpg",
        alt: "Hambúrguer com cheddar, cebola caramelizada, bacon e molho cremoso"
    },
    burgerCebolaBacon: {
        src: "/images/burger-cebola-bacon.jpg",
        alt: "Hambúrguer com cebola grelhada, bacon e queijo derretido com molho cremoso"
    },
    almofadasDeQueijo: {
        src: "/images/almofadas-de-queijo.jpg",
        alt: "Almofadas de queijo empanadas mergulhadas em molho de tomate"
    },
    ambiente: {
        src: "/images/ambiente.jpg",
        alt: "Interior da Pão com Carne: parede com a logo, bancada de madeira e banquetas"
    },
    meuMano: {
        src: "/menu/meu-mano-chimichurri.png",
        alt: "Hambúrguer com maionese de chimichurri, tomate grelhado, bacon e queijo prato"
    },
    chimichickenJr: {
        src: "/images/chimichicken-jr.jpg",
        alt: "Sanduíche de frango empanado com alface e maionese verde"
    },
    doubleFake: {
        src: "/menu/fake-smash.png",
        alt: "Hambúrguer smash duplo com cheddar e alface, servido com bolinhas empanadas"
    },
    batataDaCasa: {
        src: "/images/batata-da-casa.jpg",
        alt: "Batata frita com molho de queijo, bacon, parmesão e cebolinha"
    },
    burgerDuasMaos: {
        src: "/images/burger-duas-maos.jpg",
        alt: "Hambúrguer com cebola roxa, bacon e queijo cremoso segurado com as duas mãos"
    },
    doisBurgers: {
        src: "/images/dois-burgers.jpg",
        alt: "Dois hambúrgueres em uma cesta, com batata cheia de cheddar e bacon ao fundo"
    },
    heroPoster: {
        src: "/images/hero-poster.jpg",
        alt: ""
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0l7dstyrhg2az._.js.map