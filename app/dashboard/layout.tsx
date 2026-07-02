import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings,
  LogOut,
  Bell
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-64 border-r border-gray-200 bg-white shadow-sm hidden md:flex md:flex-col">
        <div className="flex h-16 shrink-0 items-center border-b border-gray-100 px-6">
          <Link href="/" className="flex items-center gap-2 text-navy hover:text-blue transition-colors">
            <ShoppingCart size={24} className="text-blue" />
            <span className="font-display text-xl font-black uppercase tracking-widest">
              Cart N Buy
            </span>
          </Link>
        </div>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
          <Link href="/dashboard" className="flex items-center gap-3 rounded-lg bg-blue/10 px-3 py-2 text-sm font-semibold text-blue transition-colors">
            <LayoutDashboard size={18} />
            Overview
          </Link>
          <Link href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-navy transition-colors">
            <ShoppingCart size={18} />
            Orders
          </Link>
          <Link href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-navy transition-colors">
            <Package size={18} />
            Products
          </Link>
          <Link href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-navy transition-colors">
            <Users size={18} />
            Customers
          </Link>
          <div className="mt-auto pt-4">
            <Link href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-navy transition-colors">
              <Settings size={18} />
              Settings
            </Link>
            <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors mt-1">
              <LogOut size={18} />
              Log Out
            </Link>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:pl-64">
        {/* Top Header */}
        <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white/80 px-4 shadow-sm backdrop-blur-md sm:gap-x-6 sm:px-6 lg:px-8">
          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1 items-center">
              <h2 className="font-display text-lg font-bold text-navy">Dashboard</h2>
            </div>
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <button type="button" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500">
                <span className="sr-only">View notifications</span>
                <Bell size={20} />
              </button>
              <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />
              <div className="flex items-center gap-x-4">
                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue to-teal text-white flex items-center justify-center font-bold text-sm shadow-md">
                  A
                </div>
                <span className="hidden lg:flex lg:items-center">
                  <span className="text-sm font-semibold leading-6 text-gray-900" aria-hidden="true">
                    Admin User
                  </span>
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
