import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";

export default function NovoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Header title="Novo Lançamento" />
      <main className="max-w-md mx-auto pb-24 px-4">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
