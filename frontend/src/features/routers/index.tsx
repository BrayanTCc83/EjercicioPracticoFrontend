import { RouterProvider } from "react-router";

import router from "./card-routes";

const CardRoutes = () => {
    return (
        <>
            <RouterProvider
                router={router}
            />
        </>
    );
};

export default CardRoutes;