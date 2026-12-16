import Login from '../components/Login.jsx'
import { Toaster } from "react-hot-toast";

export default function Authentication(){
    return(
        <>
            <Toaster />
            <Login />
        </>
    );
}