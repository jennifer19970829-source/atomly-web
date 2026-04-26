/**
 * Counter View Component
 *
 * Munger inversion — steel-manned counter arguments to the atom's principle.
 * Displayed in piece detail page after the source meta but before content.
 */
import type { CounterView as CounterViewData } from '@/lib/supabase/types';

export function CounterView({ data }: { data: CounterViewData }) {
  if (!data?.arguments?.length) return null;

  return (
    <section className="rounded-2xl bg-amber-light border border-amber/20 p-5 sm:p-6 mb-8">
      <div className="text-xs font-semibold text-amber-DEFAULT uppercase tracking-wider mb-3 flex items-center gap-2">
        ⚖️ Counter View · Munger Inversion
      </div>
      <ul className="space-y-3 mb-4">
        {data.arguments.map((arg, i) => (
          <li key={i} className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber/20 text-amber-DEFAULT flex items-center justify-center text-xs font-bold">
              {i + 1}
            </span>
            <div>
              <p className="text-sm leading-relaxed">「{arg.claim}」</p>
              {arg.attribution && (
                <p className="text-xs text-grey-1 mt-1">— {arg.attribution}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
      {data.open_question && (
        <p className="text-sm italic text-grey-1 pt-3 border-t border-amber/30">
          ❓ {data.open_question}
        </p>
      )}
    </section>
  );
}
