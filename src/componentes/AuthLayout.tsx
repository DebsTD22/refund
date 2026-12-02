import { Outlet } from "react-router";

import logoSvg from "../assets/logo.svg"

export function AuthLayout(){
    return(
        <div 
            className="w-screen h-screen bg-gray-400 flex flex-col justify-center 
            items-center text-gray-100 p-10"
        >
            <main 
                className="bg-gray-500 w-full p-8 rounded-md flex items-center flex-col
                md:max-w-115.5"
            >
                <img className="my-8" src={logoSvg} alt="Logo" />

                <Outlet></Outlet>
            </main>
        </div>
    )
}