import React, { useState } from "react";
import { Clock, FlaskConical, Gamepad2} from "lucide-react";
import GameCard from "./GameCard";

type Filter = "all" | "game" | "simulation";

interface GameData {
    id: string;
    title: string;
    description: string;
    link: string;
    logo?: string;
    bgImg?: string;
    category?: string;
}

const FILTERS: { id: Filter; label: string }[] = [
    {
        id: "all",
        label: "All"
    },
    {
        id: "game",
        label: "Games"
    },
    {
        id: "simulation",
        label: "Simulations"
    }
];

export default function GameGrid({ games }: { games: GameData[]}){
    const [active, setActive]=useState<Filter>("all");
    const visibleGames = active==="all"?games: games.filter((game)=>game.category===active);

    const emptyLabel = active==="game"?"No games yet, coming soon!":active==="simulation"?"No simulations yet, coming soon!":"Nothing here yet, coming soon!";

    const EmptyIcon = active==="game"?Gamepad2: active==="simulation"?FlaskConical:Clock;

    return (
        <>
            <div className="filters" role="tablist" aria-label="Filter projects">
                {FILTERS.map((filter)=>(
                    <button
                        key={filter.id}
                        type="button"
                        role="tab"
                        aria-selected={active===filter.id}
                        className={`filter-btn ${active===filter.id ? "is-active": ""}`}
                        onClick={()=>setActive(filter.id)}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>

            {visibleGames.length===0?(
                <div className="empty-state" role="status">
                    <EmptyIcon
                        className="empty-icon"
                        size={36}
                        strokeWidth={1.5}
                        aria-hidden="true"
                    />
                    <p className="empty-text">{emptyLabel}</p>
                </div>
            ):(
                <div className="container">
                    {visibleGames.map((game)=>(
                        <GameCard key={game.id} game={game} />
                    ))}
                </div>
            )}
            
        </>
    );
}
