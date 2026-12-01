'use client';
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Sankey, Tooltip, Rectangle, Layer, ResponsiveContainer } from 'recharts';

interface SankeyNode { name: string; }
interface SankeyLink { source: number; target: number; value: number; }


const PASTEL_PALETTE = ['#60A5FA', '#34D399', '#FBBF24', '#F472B6', '#A78BFA', '#FDE047', '#A7F3D0', '#FCA5A5'];
export function SankeyDiagram({ data, title, height = 350 }: { data: { nodes: SankeyNode[]; links: SankeyLink[] }; title: string; height?: number }) {
  const fmt = (val: any) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(val || 0));

  const CustomNode = (props: any) => {
    const { x, y, width, height, index, payload } = props;
    const isLeft = index < 3;
    return (
      <Layer key={`node-${index}`}>
        <Rectangle x={x} y={y} width={width} height={height} fill={PASTEL_PALETTE[index % PASTEL_PALETTE.length]} fillOpacity={0.9} />
        <text x={isLeft ? x - 6 : x + width + 6} y={y + height / 2} textAnchor={isLeft ? 'end' : 'start'} dominantBaseline="middle" className="text-xs font-semibold fill-ink">
          {payload.name}
        </text>
      </Layer>
    );
  };

  const CustomLink = (props: any) => {
    const { sourceX, targetX, sourceY, targetY, sourceControlX, targetControlX, linkWidth, index } = props;
    return (
      <path key={`link-${index}`} d={`M${sourceX},${sourceY}C${sourceControlX},${sourceY} ${targetControlX},${targetY} ${targetX},${targetY}`} fill="none" stroke="var(--ink-muted)" strokeWidth={linkWidth} strokeOpacity={0.3} />
    );
  };

  if (!data || !data.nodes || data.nodes.length === 0 || !data.links || data.links.length === 0) {
    return (
      <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm w-full flex flex-col justify-center items-center" style={{ height }}>
        <p className="text-sm text-ink-muted">Belum ada data alur kas yang cukup untuk ditampilkan.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm w-full">
      <h3 className="text-sm font-semibold text-ink mb-4">{title}</h3>
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <Sankey data={data} node={CustomNode} link={CustomLink} nodePadding={24} margin={{ left: 100, right: 100, top: 20, bottom: 20 }} nodeWidth={12}>
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-border)', borderRadius: '8px', color: 'var(--ink)' }}
              itemStyle={{ color: 'var(--ink)' }}
              formatter={(val: any) => fmt(val)} 
            />
          </Sankey>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
