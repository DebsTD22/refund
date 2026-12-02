import { BrowserRouter } from "react-router";
import { AuthRoutes } from "./AuthRoutes";
import { ManagerRoutes } from "./ManagerRoutes";
import { EmployeeRoutes } from "./EmployeeRoutes";
import { Loading } from "../componentes/Loading";

const isLoading = false

const session ={
    user: {
        role: "manger",
    },
}

export function Routes(){
    function Route(){
        switch (session?.user.role) {
            case "employee":
                return <EmployeeRoutes/>
                break;

            case "manger":
                return <ManagerRoutes/>
                break;
        
            default:
                return <AuthRoutes/>
                break;
        }
    }

    if(isLoading){
        return <Loading/>
    }

    return (
        <BrowserRouter>
            <Route/>
        </BrowserRouter>
    )
}