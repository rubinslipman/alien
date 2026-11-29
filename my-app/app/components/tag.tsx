'use client'
import { Button } from "@/components/ui/button"

export default function Tag({ name, active, onClick }: { name: string, active: boolean, onClick: any}) {
    return (
        <Button
            variant="default"
            onClick={onClick}
            className={active ? 'bg-blue-500' : ''}
        >
            {name}
        </Button>
    )
}
