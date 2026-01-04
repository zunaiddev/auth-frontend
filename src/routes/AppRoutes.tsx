import {createBrowserRouter} from 'react-router-dom';
import Login from "../pages/Login.tsx";
import RootLayout from "../layouts/RootLayout.tsx";
import Signup from "../pages/Signup.tsx";

const routes = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout/>,
        children: [
            {
                path: '/login',
                element: <Login/>
            },
            {
                path: 'signup',
                element: <Signup/>
            }
        ]
    }
]);

export default routes;