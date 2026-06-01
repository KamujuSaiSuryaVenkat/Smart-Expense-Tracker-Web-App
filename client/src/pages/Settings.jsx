import { User, Shield, Bell, Lock } from 'lucide-react'
import { PanelCard } from '../components/cards/PanelCard'

export default function Settings() {
  return (
    <div className="space-y-6">
      <PanelCard title="Profile & security">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-950">
            <div className="flex items-center gap-4">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-900 text-white dark:bg-slate-200 dark:text-slate-950">A</div>
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">Aarav Sharma</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">aarav@example.com</p>
              </div>
            </div>
          </div>
          <div className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-950">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Account status</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Your account is secured, and your settings are synced across all devices.</p>
          </div>
        </div>
      </PanelCard>

      <div className="grid gap-6 xl:grid-cols-2">
        {[
          { icon: User, title: 'Personal profile', description: 'Edit your display name, email, and account preferences.' },
          { icon: Shield, title: 'Security', description: 'Manage passwords, sessions, and two-factor authentication.' },
          { icon: Bell, title: 'Notifications', description: 'Customize budget alerts, reports, and reminders.' },
          { icon: Lock, title: 'Privacy', description: 'Review app permissions and secure data sharing options.' }
        ].map((item) => (
          <div key={item.title} className="rounded-[32px] border border-slate-200/80 bg-white/90 p-6 shadow-card backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/90">
            <div className="flex items-start gap-4">
              <item.icon className="mt-1 h-5 w-5 text-slate-700 dark:text-slate-200" />
              <div>
                <p className="font-semibold text-slate-950 dark:text-white">{item.title}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
