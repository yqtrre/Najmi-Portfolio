import { useState } from 'react';
import { Server, Shield, Lock, BarChart3, Network } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
  interactiveHover?: boolean;
}

export function HomelabDiagram({ className = '' }: { className?: string }) {
  return (
    <div
      className={`w-full h-full bg-[#F8F7FC] p-3 sm:p-4 flex flex-col justify-between select-none ${className}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-outline/15 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-pastel-lavender border border-outline">
            <Server className="w-3 h-3 text-on-surface" />
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-on-surface tracking-tight">
            PROXMOX VE · LAB-01
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[9px] sm:text-[10px] text-secondary font-semibold">
          <Lock className="w-2.5 h-2.5" />
          TAILSCALE MESH
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 my-auto py-2">
        <div className="rounded-md bg-white border border-outline p-2 flex flex-col gap-1">
          <span className="font-mono text-[9px] text-on-surface-variant">VM 101</span>
          <span className="font-title text-[10px] sm:text-[11px] font-bold text-on-surface truncate">
            Debian Host
          </span>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-pastel-mint border border-outline" />
            <span className="font-mono text-[8px] text-on-surface-variant">Docker</span>
          </div>
        </div>
        <div className="rounded-md bg-pastel-lavender/45 border border-outline p-2 flex flex-col gap-1">
          <span className="font-mono text-[9px] text-on-surface/70">LXC 202</span>
          <span className="font-title text-[10px] sm:text-[11px] font-bold text-on-surface truncate">
            Portainer
          </span>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary border border-outline" />
            <span className="font-mono text-[8px] text-on-surface/80">Compose</span>
          </div>
        </div>
        <div className="rounded-md bg-white border border-outline p-2 flex flex-col gap-1">
          <span className="font-mono text-[9px] text-on-surface-variant">VM 103</span>
          <span className="font-title text-[10px] sm:text-[11px] font-bold text-on-surface truncate">
            Internal DNS
          </span>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-pastel-blue border border-outline" />
            <span className="font-mono text-[8px] text-on-surface-variant">WireGuard</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-outline/15 font-mono text-[9px] sm:text-[10px] text-on-surface-variant">
        <span className="inline-flex items-center gap-1">
          <Shield className="w-3 h-3 text-on-surface" />
          Zero WAN Ports
        </span>
        <span className="text-on-surface font-medium">Snapshots · Bridge LAN</span>
      </div>
    </div>
  );
}

export function AttendanceChartDiagram({ className = '' }: { className?: string }) {
  const weeks = [
    { label: 'W1', morning: 88, afternoon: 92 },
    { label: 'W3', morning: 84, afternoon: 90 },
    { label: 'W5', morning: 79, afternoon: 86 },
    { label: 'W7', morning: 72, afternoon: 84 },
    { label: 'W9', morning: 76, afternoon: 85 },
    { label: 'W11', morning: 81, afternoon: 89 },
  ];

  return (
    <div
      className={`w-full h-full bg-[#F5FBF8] p-3 sm:p-4 flex flex-col justify-between select-none ${className}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-outline/15 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-pastel-mint border border-outline">
            <BarChart3 className="w-3 h-3 text-on-surface" />
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-on-surface tracking-tight">
            RSTUDIO · GGPLOT2
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[9px] text-on-surface-variant">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-sm bg-pastel-mint border border-outline" />
            AM
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-sm bg-pastel-olive border border-outline" />
            PM
          </span>
        </div>
      </div>

      <div className="flex items-end justify-between gap-2 flex-1 pt-3 pb-1 px-1">
        {weeks.map((week) => (
          <div key={week.label} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
            <div className="w-full flex items-end justify-center gap-1 h-[78%]">
              <div
                className="flex-1 rounded-t-[3px] bg-pastel-mint border border-outline transition-transform duration-300 group-hover:scale-y-105 origin-bottom"
                style={{ height: `${week.morning}%` }}
              />
              <div
                className="flex-1 rounded-t-[3px] bg-pastel-olive border border-outline transition-transform duration-300 group-hover:scale-y-105 origin-bottom"
                style={{ height: `${week.afternoon}%` }}
              />
            </div>
            <span className="font-mono text-[9px] text-on-surface-variant tabular-nums">
              {week.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-outline/15 font-mono text-[9px] sm:text-[10px] text-on-surface-variant">
        <span>Faceted Session Rate (%)</span>
        <span className="text-on-surface font-medium">Exploratory Summary</span>
      </div>
    </div>
  );
}

export function ProjectVisual({
  project,
  className = '',
  interactiveHover = true,
}: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.imageType === 'homelab') {
    return <HomelabDiagram className={className} />;
  }

  if (project.imageType === 'attendance') {
    return <AttendanceChartDiagram className={className} />;
  }

  if (imgFailed || !project.imageSrc) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-2 ${project.accentBg}/40 text-on-surface p-4 text-center ${className}`}
      >
        <Network className="w-8 h-8" strokeWidth={1.75} />
        <span className="font-title text-sm font-semibold">{project.shortTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={project.imageSrc}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`w-full h-full object-cover ${
        interactiveHover
          ? 'transition-transform duration-300 ease-out group-hover:scale-105'
          : ''
      } ${className}`}
    />
  );
}
