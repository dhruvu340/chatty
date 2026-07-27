import { useParams } from "next/navigation"
import { useMemo } from "react"

export const useConversation = ()=>{
    const param = useParams()
    const converationId = useMemo(()=>{
        return param?.conversationId || "" as string 
    },[param.converationId]);

    const isActive = useMemo(()=>!!converationId,[converationId]);

    return {isActive,converationId};
}