import {
  Activity, ArrowLeft, ArrowRight, ArrowUpRight, Armchair, Baby, BedDouble, BookOpen, Brain, Briefcase, Building2, Bus,
  Castle, Cctv, Check, CircleDot, Coffee, CupSoda, Drama, Droplet, Droplets, Dumbbell, ExternalLink, Feather, Film, Flag,
  Flame, Flower, Flower2, Footprints, Gamepad2, Gem, GlassWater, Goal, Handshake, HeartPulse, House, Landmark, Layers,
  LayoutGrid, Leaf, Map, MapPin, Maximize2, Medal, Menu, MessageCircle, Mountain, MoveVertical, Music, PartyPopper,
  PawPrint, Plus, Route, Scissors, ShieldCheck, ShoppingBasket, Sofa, Sparkles, Sprout, SquareStack, Store, Sun, Target,
  Tent, ToyBrick, TreeDeciduous, Trees, Trophy, Users, Utensils, Waves, Wine, X, Zap,
  type LucideIcon,
} from "lucide-react";

/** Only the icons the site uses — keeps the static bundle small. */
const ICONS: Record<string, LucideIcon> = {
  Activity, ArrowLeft, ArrowRight, ArrowUpRight, Armchair, Baby, BedDouble, BookOpen, Brain, Briefcase, Building2, Bus,
  Castle, Cctv, Check, CircleDot, Coffee, CupSoda, Drama, Droplet, Droplets, Dumbbell, ExternalLink, Feather, Film, Flag,
  Flame, Flower, Flower2, Footprints, Gamepad2, Gem, GlassWater, Goal, Handshake, HeartPulse, Home: House, House, Landmark,
  Layers, LayoutGrid, Leaf, Map, MapPin, Maximize2, Medal, Menu, MessageCircle, Mountain, MoveVertical, Music, PartyPopper,
  PawPrint, Plus, Route, Scissors, ShieldCheck, ShoppingBasket, Sofa, Sparkles, Sprout, SquareStack, Store, Sun, Target,
  Tent, ToyBrick, TreeDeciduous, Trees, Trophy, Users, Utensils, Waves, Wine, X, Zap,
};

export function Icon({ name, className = "size-5", strokeWidth = 1.1 }: { name: string; className?: string; strokeWidth?: number }) {
  const C = ICONS[name];
  if (!C) return null;
  return <C className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
