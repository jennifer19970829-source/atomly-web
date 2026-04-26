/**
 * Visualization Renderer
 *
 * v0 supports 4 viz types: spectrum, payoff_matrix_2x2, loop, power_curve
 * Future Tier 4: 8 more (s_curve, funnel, iceberg, dot_grid_sparse, network_graph, etc)
 */

interface SpectrumData {
  left_label: string;
  right_label: string;
  ratio: number;
}

interface PayoffMatrixData {
  x_label: string;
  y_label: string;
  quadrants: {
    high_high: string;
    low_high: string;
    high_low: string;
    low_low: string;
  };
}

interface LoopData {
  nodes: string[];
}

interface VizSpec {
  type: 'spectrum' | 'payoff_matrix_2x2' | 'loop' | 'power_curve' | string;
  caption: string;
  data: SpectrumData | PayoffMatrixData | LoopData | Record<string, unknown>;
}

export function Visualization({ spec }: { spec: VizSpec }) {
  if (!spec?.type) return null;

  return (
    <figure className="my-6 p-4 sm:p-5 rounded-xl bg-grey-4 border border-grey-3">
      <div className="text-xs text-grey-1 mb-3 text-center font-medium">{spec.caption}</div>
      <div className="flex items-center justify-center min-h-[120px]">
        {renderViz(spec)}
      </div>
    </figure>
  );
}

function renderViz(spec: VizSpec) {
  switch (spec.type) {
    case 'spectrum':
      return <SpectrumViz data={spec.data as SpectrumData} />;
    case 'payoff_matrix_2x2':
      return <PayoffMatrixViz data={spec.data as PayoffMatrixData} />;
    case 'loop':
      return <LoopViz data={spec.data as LoopData} />;
    case 'power_curve':
      return <PowerCurveViz />;
    default:
      return <p className="text-xs text-grey-2 italic">[viz type "{spec.type}" coming soon]</p>;
  }
}

function SpectrumViz({ data }: { data: SpectrumData }) {
  return (
    <svg viewBox="0 0 360 100" className="w-full max-w-md" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="50" x2="320" y2="50" stroke="#D4D4D4" strokeWidth="2" />
      <circle cx="40" cy="50" r="8" fill="#525252" />
      <circle cx="320" cy="50" r="8" fill="#4F46E5" />
      <text x="40" y="80" textAnchor="middle" fontSize="11" fill="#525252">
        {data.left_label}
      </text>
      <text x="320" y="80" textAnchor="middle" fontSize="11" fill="#4F46E5" fontWeight="600">
        {data.right_label}
      </text>
      <text x="180" y="35" textAnchor="middle" fontSize="11" fill="#737373" fontStyle="italic">
        {data.ratio}× 差距
      </text>
    </svg>
  );
}

function PayoffMatrixViz({ data }: { data: PayoffMatrixData }) {
  return (
    <div className="grid grid-cols-2 gap-1 w-full max-w-sm text-xs">
      <div className="p-3 bg-white rounded border border-grey-3 text-center min-h-[60px]">
        <div className="font-medium">{data.quadrants.low_high}</div>
      </div>
      <div className="p-3 bg-white rounded border-2 border-indigo text-center min-h-[60px]">
        <div className="font-medium text-indigo-dark">{data.quadrants.high_high}</div>
      </div>
      <div className="p-3 bg-white rounded border-2 border-indigo text-center min-h-[60px]">
        <div className="font-medium text-indigo-dark">{data.quadrants.low_low}</div>
      </div>
      <div className="p-3 bg-white rounded border border-grey-3 text-center min-h-[60px]">
        <div className="font-medium">{data.quadrants.high_low}</div>
      </div>
    </div>
  );
}

function LoopViz({ data }: { data: LoopData }) {
  return (
    <div className="flex items-center gap-2 flex-wrap justify-center text-xs">
      {data.nodes.map((node, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="px-2.5 py-1.5 bg-white border border-grey-3 rounded-full font-medium">
            {node}
          </span>
          {i < data.nodes.length - 1 && <span className="text-grey-2">→</span>}
        </div>
      ))}
      <span className="text-grey-2 ml-2">↻</span>
    </div>
  );
}

function PowerCurveViz() {
  return (
    <svg viewBox="0 0 320 140" className="w-full max-w-sm" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="120" x2="300" y2="120" stroke="#D4D4D4" />
      <line x1="30" y1="120" x2="30" y2="20" stroke="#D4D4D4" />
      <path
        d="M 30 120 Q 80 100, 130 70 T 280 25"
        stroke="#4F46E5"
        strokeWidth="2.5"
        fill="none"
      />
      <text x="290" y="135" fontSize="10" fill="#525252">已存在年數</text>
      <text x="10" y="20" fontSize="10" fill="#525252" transform="rotate(-90, 10, 20)">
        預期剩餘
      </text>
    </svg>
  );
}
