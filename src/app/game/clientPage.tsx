"use client";

import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function ClientGamePage() {
    return (
        <div className="h-screen w-full grid grid-rows-[auto_1fr] grid-cols-[1fr]">
            <div className="w-full bg-gray-400 flex justify-center">
                <p className="text-2xl mt-2 mb-2">Text Adventure Game</p>
            </div>

            <div className="grid grid-cols-[5fr_2fr] gap-2 mb-2 h-full overflow-hidden">
                <div className="ml-2 flex flex-col h-full overflow-hidden">
                    <ScrollArea className="h-full">
                        {Array.from({ length: 50 }).map((_, i) => (
                            <p key={i}>Test {i + 1}</p>
                        ))}
                    </ScrollArea>
                </div>

                <Card className="mr-2 bg-blue-200 h-full flex flex-col overflow-hidden">
                    <ScrollArea className="h-full ml-2 mr-2">
                        <p className="text-center text-2xl mb-4">Information:</p>
                        {Array.from({ length: 50 }).map((_, i) => (
                            <p key={i}>Test {i + 1}</p>
                        ))}
                    </ScrollArea>
                </Card>
            </div>
        </div>
    )
}