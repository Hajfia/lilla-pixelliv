import { useEffect } from "react"
import { usePetStore } from "../store/petStore"

const BITE_MS = 3000

const usePetEating = () => {
    const activity = usePetStore((state) => state.activity)
    const bowl = usePetStore((state) => state.bowl)
    const takeBite = usePetStore((state) => state.takeBite)

    useEffect(() => {
        if (activity !== "eat") return
        const timer = window.setTimeout(takeBite, BITE_MS) 
        return () => window.clearTimeout(timer)
    }, [activity, bowl, takeBite])
}

export default usePetEating