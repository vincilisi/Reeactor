import { createBrowserRouter } from "react-router-dom";
import Layout from "../Components/layout/Layout";
import Homepage from "../views/Homepage";
import routes from "./routes";
import { getAllGamesLoader, getAllGenres, getSearchedGames, getFilteredGensreGames } from "./loaders";
import SearchPage from "../views/SearchPage";
import GenrePage from "../views/GenrePage";
import AuthenticationLayout from "../Components/layout/AuthenticationLayout";
import RegisterPage from "../views/RegisterPage";
import LoginPage from "../views/LoginPage";

const router = createBrowserRouter([
    {
        path: routes.home,
        Component: Layout,
        loader: getAllGenres,
        children: [
            {
                path: routes.home,
                Component: Homepage,
                loader: getAllGamesLoader,
            },
            {
                path: routes.search,
                Component: SearchPage,
                loader: getSearchedGames,
            },
            {
                path: routes.genre,
                Component: GenrePage,
                loader: getFilteredGensreGames,
            },
        ],
    },
    {
        path: '/auth',
        Component: AuthenticationLayout,
        children: [
            {
                path: 'register',
                Component: RegisterPage,
            },
            {
                path: 'login',
                Component: LoginPage,
            },
        ],
    }
]);

export default router;