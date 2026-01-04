import {Outlet} from 'react-router-dom';

function RootLayout() {
    return (
        <div className="w-screen h-screen bg-gray-900 flex justify-center items-center">
            <Outlet/>
        </div>
    );
}

export default RootLayout;