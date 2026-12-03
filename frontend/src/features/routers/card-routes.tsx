import { createBrowserRouter } from "react-router";

import CardsList from "@/features/cards/pages/list";
import EditCardAlias from "@/features/cards/pages/update";

const router = createBrowserRouter([
    {
        path: "/",
        element: <CardsList />,
    },
    {
        path: "/tarjetas",
        element: <CardsList />,
        children: [
            {
                path: "/tarjetas/:cardId/editar",
                element: <EditCardAlias />,
            },
        ]
    },
]);

export default router;