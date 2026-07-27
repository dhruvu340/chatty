import { MessageSquare, Users } from "lucide-react";
import { usePathname } from "next/navigation"
import { useMemo } from "react";

export const useNavigation = ()=>{
    const pathname = usePathname();
    const paths = useMemo(()=>[
        {
            name:"conversation",
            path:"/conversation",
            icon:<MessageSquare/>,
            active:pathname.startsWith("/conversation"),
        },
        {
            name:"friends",
            path:"/friends",
            icon:<Users/>,
            active:pathname === "/friends",
        }
    ],[pathname]);


    return paths;
}