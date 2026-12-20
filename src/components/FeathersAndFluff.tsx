import { ArrowRight, Bird, CalendarDays, Check, ClipboardList, Download, Egg, House, Rabbit, Users, Wheat } from 'lucide-react';

const features = [
  {
    icon: House,
    title: 'Coops & flock',
    description: 'Organize birds by coop and keep individual records for breed, purpose, status, hatch date, weight, and parentage.',
  },
  {
    icon: Egg,
    title: 'Egg production',
    description: 'Log egg counts and cracked eggs by coop and date, and review your production history.',
  },
  {
    icon: Wheat,
    title: 'Feed & stock',
    description: 'Record feed refills and usage, monitor coop stock, and see low-feed thresholds. Changes saved offline sync when the app is open and online again.',
  },
  {
    icon: Bird,
    title: 'Meat records',
    description: 'Record meat production and weights, note withdrawal clearance, and set a slaughter date on a bird record.',
  },
  {
    icon: Rabbit,
    title: 'Rabbits & hutches',
    description: 'Keep individual rabbits in hutches with their breed, sex, notes, breeding status, and optional date bred. Update the status as circumstances change.',
  },
  {
    icon: CalendarDays,
    title: 'Litters & target dates',
    description: 'Track babies by litter, including their hutch, birth date, count, and optional parents. Choose a target age in weeks to calculate the target slaughter date.',
  },
  {
    icon: ClipboardList,
    title: 'Care & daily work',
    description: 'Schedule recurring coop maintenance and review upcoming tasks alongside flock and production summaries.',
  },
  {
    icon: Users,
    title: 'Farm team & review',
    description: 'Invite workers to your farm. Their submissions can be reviewed and verified by the owner before they count in your records.',
  },
  {
    icon: Download,
    title: 'Export your records',
    description: 'Export synchronized farm records as JSON, including coops, birds, hutches, rabbits, litters, logs, and tasks. Team access and account data are not included.',
  },
];

const plans = [
  {
    name: 'Starter',
    price: '$0',
    description: 'For backyard flocks',
    details: ['Up to 25 active birds', 'Up to 2 workers', 'Poultry and rabbit records', 'Egg, feed, meat, and care records'],
    available: true,
  },
  {
    name: 'Homestead Plus',
    price: '$9.99',
    description: 'For growing family farms',
    details: ['Up to 100 birds', 'Up to 2 workers', 'Ad-free experience'],
    available: false,
  },
  {
    name: 'Commercial Pro',
    price: '$14.99',
    description: 'For full-scale operations',
    details: ['Unlimited birds', 'Unlimited workers', 'Ad-free experience'],
    available: false,
  },
];

export function FeathersAndFluff() {
  return (
    <article className="bg-[#0B0F17]">
      <section className="relative overflow-hidden border-b border-slate-800/80 py-20">
        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-emerald-700/15 blur-3xl" />
        <div className="relative mx-auto flex max-w-7xl flex-col-reverse gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-mono text-emerald-400">QK LABS · POULTRY &amp; RABBIT RECORDS</p>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Feathers and Fluff</h1>
            <p className="mt-4 text-xl font-semibold text-emerald-300">Your flock and rabbits, together.</p>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Organize everyday care and production for your poultry and rabbits, from coops and egg logs to hutches,
              breeding, and litters. Work with your farm team from a phone or computer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/feathers-and-fluff/" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:from-emerald-300 hover:to-cyan-300">
                Open Feathers and Fluff <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#pricing" className="inline-flex items-center rounded-lg border border-emerald-700 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-emerald-300 hover:bg-slate-800">
                View plans &amp; pricing
              </a>
              <a href="/#contact" className="inline-flex items-center rounded-lg border border-slate-700 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:bg-slate-800">
                Contact the team
              </a>
            </div>
          </div>
          <img src="/feathers-and-fluff/icon.svg" alt="" className="h-24 w-24 rounded-2xl shadow-lg sm:h-32 sm:w-32" />
        </div>
      </section>

      <section className="border-b border-slate-800/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="mb-2 text-xs font-mono text-emerald-400">WHAT YOU CAN DO</p>
            <h2 className="text-3xl font-bold tracking-tight text-white">The details of daily care, in one place.</h2>
            <p className="mt-4 leading-relaxed text-slate-300">Keep your own records up to date and give your team a shared view of the work.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
                <Icon className="mb-4 h-6 w-6 text-emerald-400" aria-hidden="true" />
                <h3 className="mb-2 text-xl font-bold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 border-b border-slate-800/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="mb-2 text-xs font-mono text-emerald-400">PLANS &amp; PRICING</p>
            <h2 className="text-3xl font-bold tracking-tight text-white">A plan for your flock and rabbits.</h2>
            <p className="mt-4 leading-relaxed text-slate-300">
              Start with the free Starter plan. Paid plans are planned but cannot be purchased until billing is ready;
              their pricing and features may change.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <div key={plan.name} className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
                <p className="text-sm text-slate-400">{plan.description}</p>
                <h3 className="mt-1 text-xl font-bold text-white">{plan.name}</h3>
                <p className="mt-4 text-3xl font-bold text-white">
                  {plan.price}<span className="text-sm font-normal text-slate-400"> / month</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-300">
                  {plan.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                {plan.available ? (
                  <a href="/feathers-and-fluff/" className="mt-8 rounded-lg bg-emerald-400 px-4 py-3 text-center text-sm font-semibold text-slate-950 hover:bg-emerald-300">
                    Get started free
                  </a>
                ) : (
                  <p className="mt-8 rounded-lg border border-slate-700 px-4 py-3 text-center text-sm text-slate-400">
                    Paid plan coming soon
                  </p>
                )}
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-400">The free plan may include advertising when available.</p>
        </div>
      </section>

      <section className="border-b border-slate-800/80 bg-slate-950/50 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-2 text-xs font-mono text-emerald-400">GETTING STARTED</p>
            <h2 className="text-3xl font-bold tracking-tight text-white">Start with the animals you care for.</h2>
            <ol className="mt-6 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-slate-300">
              <li>Open the app and explore the guest preview, or sign in to create your farm.</li>
              <li>Add coops for poultry or hutches for rabbits, then create your animal records.</li>
              <li>Log production and care, or record a litter and choose its target age.</li>
              <li>Invite workers if needed, review their submissions, and check that changes have synced.</li>
            </ol>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-8">
            <h3 className="text-xl font-bold text-white">Your records and privacy</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Feed changes saved offline remain on that device until they sync. Clearing browser storage can remove
              unsynchronized changes. Export is available once records and queued feed changes have synchronized;
              it is not a full account restore.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              For an account or data deletion request, contact the team and select Feathers and Fluff.
            </p>
            <a href="/#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300">
              Contact support <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
