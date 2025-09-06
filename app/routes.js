import { index, route, layout, prefix } from "@react-router/dev/routes";
import { flatRoutes } from "@react-router/fs-routes";

// export default flatRoutes({
//     rootDirectory: "pages",
//     //   ignoredRouteFiles: ["home.tsx"],
// });

const fsRouters = await flatRoutes();


export default [
    route("login", "pages/login.jsx"),
    route("register", "pages/register.jsx"),
    route("forgot-password", "pages/forgot-password.jsx"),
    layout('./layout.jsx', [
        index("routes/index.jsx"),
        route("template", "routes/template.jsx"),
        route("baidu", "routes/baidu.jsx"),
        route("dashboard", "routes/dashboard.jsx"),
        ...prefix('crm', await flatRoutes({ rootDirectory: 'routes/crm' })),
        ...prefix('fms', await flatRoutes({ rootDirectory: 'routes/fms' })),
        ...prefix('hrms', await flatRoutes({ rootDirectory: 'routes/hrms' })),
        ...prefix('mms', await flatRoutes({ rootDirectory: 'routes/mms' })),
        ...prefix('pm', await flatRoutes({ rootDirectory: 'routes/pm' })),
        ...prefix('pms', await flatRoutes({ rootDirectory: 'routes/pms' })),
        ...prefix('sys', await flatRoutes({ rootDirectory: 'routes/sys' })),
        ...prefix('wms', await flatRoutes({ rootDirectory: 'routes/wms' })),

    ]),
];
