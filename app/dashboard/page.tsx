import { 
  TrendingUp, 
  Users, 
  CreditCard, 
  Package, 
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import Image from "next/image";

const stats = [
  { name: 'Total Revenue', value: '£45,231.89', change: '+20.1%', changeType: 'positive', icon: CreditCard },
  { name: 'Active Users', value: '2,314', change: '+15.4%', changeType: 'positive', icon: Users },
  { name: 'Total Orders', value: '12,234', change: '+8.2%', changeType: 'positive', icon: Package },
  { name: 'Bounce Rate', value: '24.5%', change: '-4.1%', changeType: 'negative', icon: TrendingUp },
];

const recentOrders = [
  { id: '#ORD-001', customer: 'Sarah Jenkins', product: 'Silicone Spatula Set', date: 'Oct 24, 2023', amount: '£24.99', status: 'Completed' },
  { id: '#ORD-002', customer: 'Michael Chen', product: 'Smart LED Bulb', date: 'Oct 23, 2023', amount: '£45.00', status: 'Processing' },
  { id: '#ORD-003', customer: 'Emma Thompson', product: 'Dog Chew Ball', date: 'Oct 23, 2023', amount: '£12.50', status: 'Completed' },
  { id: '#ORD-004', customer: 'James Wilson', product: 'Yoga Mat', date: 'Oct 22, 2023', amount: '£35.00', status: 'Shipped' },
  { id: '#ORD-005', customer: 'Oliver Brown', product: 'Dash Cam HD', date: 'Oct 21, 2023', amount: '£120.00', status: 'Completed' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="overflow-hidden rounded-xl bg-white px-4 py-5 shadow-sm border border-gray-100 sm:p-6 transition-all hover:-translate-y-1 hover:shadow-cardHover">
            <div className="flex items-center">
              <div className="flex-shrink-0 rounded-md bg-blue/10 p-3">
                <stat.icon className="h-6 w-6 text-blue" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dt className="truncate text-sm font-medium text-gray-500">{stat.name}</dt>
                <dd className="mt-1 flex items-baseline justify-between sm:block lg:flex">
                  <div className="flex items-baseline text-2xl font-bold text-navy">
                    {stat.value}
                  </div>
                  <div className={`flex items-baseline text-sm font-semibold ${stat.changeType === 'positive' ? 'text-teal' : 'text-red-500'}`}>
                    {stat.changeType === 'positive' ? (
                      <ArrowUpRight className="h-4 w-4 self-center mr-1" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 self-center mr-1" />
                    )}
                    {stat.change}
                  </div>
                </dd>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Chart placeholder */}
        <div className="lg:col-span-2 overflow-hidden rounded-xl bg-white shadow-sm border border-gray-100">
          <div className="border-b border-gray-100 px-6 py-5">
            <h3 className="font-display text-base font-semibold leading-6 text-navy">Revenue Overview</h3>
          </div>
          <div className="px-6 py-6 h-80 flex items-center justify-center bg-gray-50/50">
            {/* Simple CSS bar chart visualization */}
            <div className="flex h-full w-full items-end justify-between gap-2 px-4 pb-4">
              {[40, 70, 45, 90, 65, 85, 100, 60, 75, 80, 50, 95].map((height, i) => (
                <div key={i} className="group relative flex w-full flex-col items-center justify-end">
                  <div 
                    className="w-full rounded-t-md bg-gradient-to-t from-blue to-blue-dark transition-all duration-500 group-hover:opacity-80"
                    style={{ height: `${height}%` }}
                  ></div>
                  <span className="mt-2 text-[10px] text-gray-400 font-medium">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm border border-gray-100">
          <div className="border-b border-gray-100 px-6 py-5 flex items-center justify-between">
            <h3 className="font-display text-base font-semibold leading-6 text-navy">Recent Orders</h3>
            <button className="text-sm font-medium text-blue hover:text-navy transition-colors">View all</button>
          </div>
          <ul role="list" className="divide-y divide-gray-100">
            {recentOrders.map((order) => (
              <li key={order.id} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-navy">{order.customer}</span>
                  <span className="text-xs text-gray-500">{order.product}</span>
                  <span className="text-[10px] text-gray-400 mt-0.5">{order.date}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-sm font-bold text-navy">{order.amount}</span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1 ${
                    order.status === 'Completed' ? 'bg-teal/10 text-teal' :
                    order.status === 'Processing' ? 'bg-blue/10 text-blue' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
