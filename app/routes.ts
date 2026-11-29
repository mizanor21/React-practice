// import { type RouteConfig, index } from "@react-router/dev/routes";

// export default [index("routes/home.tsx")] satisfies RouteConfig;


import {
    type RouteConfig,
    route,
    index,
    layout,
} from "@react-router/dev/routes";

export default [

    layout("layouts/MainLayouts.tsx", [
        index("routes/home.tsx"),
        route("jobs", "routes/jobs.tsx"),
    ]),
] satisfies RouteConfig;
