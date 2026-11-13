import { BalanceCard } from '@/components/dashboard/BalanceCard';
import { QuickInput } from '@/components/dashboard/QuickInput';
import { TransactionList } from '@/components/dashboard/TransactionList';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col bg-surface pb-10">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white font-bold">
            G
          </div>
          <span className="text-lg font-bold tracking-tight text-ink">Ganakara</span>
        </div>
        <div className="h-8 w-8 overflow-hidden rounded-full bg-surface-border">
          {/* Avatar Placeholder */}
          <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Jack" alt="User" className="h-full w-full" />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col gap-5 px-4">
        <BalanceCard />
        <QuickInput />
        <TransactionList />
      </div>
    </main>
  );
}
