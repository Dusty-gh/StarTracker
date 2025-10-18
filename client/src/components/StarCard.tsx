import { Sparkles, Cat, Rocket, Trophy, Rainbow } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useState } from "react";

export type StarDesignType = "sparkle" | "cat" | "rocket" | "trophy" | "rainbow";

interface StarCardProps {
  designType: StarDesignType;
  timestamp: Date;
  id: string;
  memeUrl?: string | null;
  isNew?: boolean;
  onClick?: () => void;
}

const starConfigs = {
  sparkle: {
    icon: Sparkles,
    gradient: "from-yellow-400 to-yellow-600",
    shadow: "shadow-[0_0_20px_rgba(250,204,21,0.4)]",
  },
  cat: {
    icon: Cat,
    gradient: "from-pink-400 to-pink-600",
    shadow: "shadow-[0_0_20px_rgba(244,114,182,0.4)]",
  },
  rocket: {
    icon: Rocket,
    gradient: "from-cyan-400 to-cyan-600",
    shadow: "shadow-[0_0_20px_rgba(34,211,238,0.4)]",
  },
  trophy: {
    icon: Trophy,
    gradient: "from-orange-400 to-orange-600",
    shadow: "shadow-[0_0_20px_rgba(251,146,60,0.4)]",
  },
  rainbow: {
    icon: Rainbow,
    gradient: "from-purple-400 via-pink-400 to-yellow-400",
    shadow: "shadow-[0_0_20px_rgba(192,132,252,0.4)]",
  },
};

export default function StarCard({ designType, timestamp, id, memeUrl, isNew = false, onClick }: StarCardProps) {
  const config = starConfigs[designType];
  const Icon = config.icon;
  const [imageError, setImageError] = useState(false);

  return (
    <Card
      className={`w-20 h-20 md:w-24 md:h-24 flex items-center justify-center overflow-hidden border-none hover-elevate transition-transform duration-300 hover:scale-105 ${
        isNew ? 'animate-bounce' : ''
      } ${!memeUrl || imageError ? `bg-gradient-to-br ${config.gradient} ${config.shadow}` : 'bg-card'} ${
        onClick ? 'cursor-pointer' : ''
      }`}
      data-testid={`star-card-${id}`}
      onClick={onClick}
    >
      {memeUrl && !imageError ? (
        <img
          src={memeUrl}
          alt="Star meme"
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
          loading="lazy"
        />
      ) : (
        <Icon className="w-10 h-10 md:w-12 md:h-12 text-white drop-shadow-lg" />
      )}
    </Card>
  );
}
