import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
    // ❌ REMOVED: route('/auth', 'routes/auth.tsx'),

    // 🏠 Main App Layout (Now accessible by everyone)
    layout("routes/protected.tsx", [
        index("routes/home.tsx"),             // Dashboard (Default Page)
        route("upload", "routes/upload.tsx"),
        route("resume/:id", "routes/resume.tsx"),
        route("codequest", "routes/codequest.tsx"),
        route("roadmap", "routes/roadmap.tsx"),
    ]),
] satisfies RouteConfig;