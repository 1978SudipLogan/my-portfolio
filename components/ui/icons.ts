import { Code2, Cpu, Database, Layers, Monitor, Rocket, Server, Smartphone, type LucideIcon } from "lucide-react";
import type { Service, SkillGroup } from "@/data/types";

export const skillIcons: Record<SkillGroup["icon"], LucideIcon> = {
  code: Code2,
  smartphone: Smartphone,
  server: Server,
  database: Database,
  layers: Layers,
  cpu: Cpu,
};

export const serviceIcons: Record<Service["icon"], LucideIcon> = {
  monitor: Monitor,
  smartphone: Smartphone,
  layers: Layers,
  server: Server,
  rocket: Rocket,
};
