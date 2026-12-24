import { Check, Minus } from 'lucide-react'
import { COMPARE_GROUPS, PLANS } from '@/lib/plans'

function Cell({ value }: { value: string }) {
  if (value === 'Included') {
    return (
      <span className="inline-flex items-center gap-1.5 text-foreground">
        <span className="grid size-4 place-items-center rounded-full bg-teal/20 text-teal-ink">
          <Check className="size-2.5" />
        </span>
        <span className="sr-only">Included</span>
      </span>
    )
  }

  if (value === '—') {
    return (
      <span className="inline-flex items-center text-muted-foreground">
        <Minus className="size-3.5" />
        <span className="sr-only">Not included</span>
      </span>
    )
  }

  return <span className="text-[0.84rem] text-foreground/85">{value}</span>
}

export function PlanCompare() {
  return (
    <div className="clay-soft overflow-hidden rounded-[2rem]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left">
          <caption className="sr-only">
            Feature comparison across the Launch, Growth and Scale plans
          </caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="w-[42%] px-5 py-4 text-[0.7rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase sm:px-6">
                Compare plans
              </th>
              {PLANS.map((plan) => (
                <th key={plan.name} scope="col" className="px-4 py-4 sm:px-5">
                  <span className="font-display block text-[0.98rem] font-semibold tracking-[-0.02em]">
                    {plan.name}
                  </span>
                  <span className="mt-1 block text-[0.7rem] font-normal text-muted-foreground">
                    KSh {plan.monthly.toLocaleString('en-KE')}/mo
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          {COMPARE_GROUPS.map((group) => (
            <tbody key={group.title}>
              <tr className="bg-foreground/[0.035]">
                <th
                  scope="colgroup"
                  colSpan={4}
                  className="px-5 py-2.5 text-[0.66rem] font-semibold tracking-[0.2em] text-brand-ink uppercase sm:px-6"
                >
                  {group.title}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <th
                    scope="row"
                    className="px-5 py-3 text-[0.84rem] font-medium text-foreground/90 sm:px-6"
                  >
                    {row.label}
                  </th>
                  {row.values.map((value, index) => (
                    <td key={`${row.label}-${PLANS[index].name}`} className="px-4 py-3 sm:px-5">
                      <Cell value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  )
}
