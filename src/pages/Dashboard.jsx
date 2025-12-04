import React, { useState } from 'react';
import { 
  LayoutDashboard, Files, PieChart, Settings, 
  UploadCloud, BarChart3, ArrowUpRight, ArrowDownRight, 
  ShieldCheck, Bell, Mail, Phone, LogOut, User 
} from 'lucide-react';

export default function Dashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('overview');

  const TabButton = ({ id, icon: Icon, label }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-3 px-6 py-4 border-l-4 transition-all w-full text-left ${
        activeTab === id 
        ? 'border-sky-600 bg-sky-50 text-sky-800' 
        : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-800'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="h-screen bg-slate-50 pt-20 flex flex-col overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col pt-8 h-full flex-shrink-0">
           <div className="px-6 mb-8">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Client Portal</p>
           </div>
           <nav className="flex flex-col flex-1">
              <TabButton id="overview" icon={LayoutDashboard} label="Overview" />
              <TabButton id="documents" icon={Files} label="Documents" />
              <TabButton id="reports" icon={PieChart} label="Reports" />
              <TabButton id="settings" icon={Settings} label="Settings" />
           </nav>
           <div className="p-6 border-t border-slate-100">
              <div className="flex items-center gap-3">
                 {/* Logic to show Profile Picture or Initials */}
                 {user?.photoURL ? (
                   <img 
                     src={user.photoURL} 
                     alt={user.displayName} 
                     className="w-10 h-10 rounded-full border border-slate-200 object-cover"
                   />
                 ) : (
                   <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 font-bold">
                      {user?.email ? user.email[0].toUpperCase() : 'U'}
                   </div>
                 )}
                 <div className="overflow-hidden">
                    <p className="text-sm font-bold text-slate-900 truncate">{user?.displayName || 'User'}</p>
                    <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                 </div>
              </div>
           </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-10 scroll-smooth">
          <div className="lg:hidden mb-6 overflow-x-auto flex gap-4 pb-2 flex-shrink-0">
              <button onClick={() => setActiveTab('overview')} className={`whitespace-nowrap px-4 py-2 rounded-lg font-medium ${activeTab === 'overview' ? 'bg-sky-600 text-white' : 'bg-white text-slate-600'}`}>Overview</button>
              <button onClick={() => setActiveTab('documents')} className={`whitespace-nowrap px-4 py-2 rounded-lg font-medium ${activeTab === 'documents' ? 'bg-sky-600 text-white' : 'bg-white text-slate-600'}`}>Documents</button>
              <button onClick={() => setActiveTab('reports')} className={`whitespace-nowrap px-4 py-2 rounded-lg font-medium ${activeTab === 'reports' ? 'bg-sky-600 text-white' : 'bg-white text-slate-600'}`}>Reports</button>
              <button onClick={() => setActiveTab('settings')} className={`whitespace-nowrap px-4 py-2 rounded-lg font-medium ${activeTab === 'settings' ? 'bg-sky-600 text-white' : 'bg-white text-slate-600'}`}>Settings</button>
          </div>

          <div className="max-w-6xl mx-auto min-h-full pb-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  {activeTab === 'overview' && 'Financial Overview'}
                  {activeTab === 'documents' && 'Document Management'}
                  {activeTab === 'reports' && 'Financial Reports'}
                  {activeTab === 'settings' && 'Account Settings'}
                </h1>
                <p className="text-slate-500 mt-1">Welcome back, {user?.displayName?.split(' ')[0] || 'Client'}.</p>
              </div>
              <div className="hidden sm:block">
                {activeTab === 'documents' || activeTab === 'overview' ? (
                  <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200">
                    <UploadCloud size={16} /> <span className="text-sm font-bold">Quick Upload</span>
                  </button>
                ) : null}
              </div>
            </div>

            {activeTab === 'overview' && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-green-50 rounded-xl group-hover:scale-110 transition-transform"><BarChart3 className="text-green-600" size={24} /></div>
                      <span className="flex items-center text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full"><ArrowUpRight size={14} className="mr-1" /> 12%</span>
                    </div>
                    <div><p className="text-slate-500 text-sm font-medium">Total Revenue</p><h3 className="text-3xl font-bold text-slate-900 mt-1">$124,500</h3></div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-4"><div className="p-3 bg-red-50 rounded-xl group-hover:scale-110 transition-transform"><ArrowDownRight className="text-red-600" size={24} /></div></div>
                    <div><p className="text-slate-500 text-sm font-medium">Total Expenses</p><h3 className="text-3xl font-bold text-slate-900 mt-1">$42,300</h3></div>
                    <div className="w-full bg-slate-100 h-1.5 mt-4 rounded-full overflow-hidden"><div className="bg-red-500 h-full w-[35%]"></div></div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-all">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-sky-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
                    <div className="flex justify-between items-start mb-4 relative z-10"><div className="p-3 bg-sky-50 rounded-xl group-hover:scale-110 transition-transform"><ShieldCheck className="text-sky-600" size={24} /></div></div>
                    <div className="relative z-10"><p className="text-slate-500 text-sm font-medium">Net Profit</p><h3 className="text-3xl font-bold text-slate-900 mt-1">$82,200</h3></div>
                  </div>
                </div>
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                  <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                      <h3 className="font-bold text-slate-900">Recent Transactions</h3>
                      <button className="text-sm text-sky-600 font-medium hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                            <th className="p-4 font-semibold">Transaction</th><th className="p-4 font-semibold">Date</th><th className="p-4 font-semibold">Status</th><th className="p-4 font-semibold text-right">Amount</th>
                          </tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-slate-100">
                          {[
                            { name: "Shopify Payout", date: "Oct 24, 2023", status: "Completed", amount: "+$1,240.00", type: "income" },
                            { name: "Adobe Creative Cloud", date: "Oct 23, 2023", status: "Pending", amount: "-$54.99", type: "expense" },
                            { name: "Upwork Payment", date: "Oct 21, 2023", status: "Completed", amount: "-$450.00", type: "expense" },
                            { name: "Client Invoice #004", date: "Oct 20, 2023", status: "Processing", amount: "+$3,200.00", type: "income" },
                          ].map((item, idx) => (
                            <tr key={idx} className="hover:bg-slate-50 transition-colors">
                              <td className="p-4 font-medium text-slate-800">{item.name}</td>
                              <td className="p-4 text-slate-500">{item.date}</td>
                              <td className="p-4"><span className={`px-2 py-1 rounded-full text-xs font-bold ${item.status === 'Completed' ? 'bg-green-100 text-green-700' : item.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>{item.status}</span></td>
                              <td className={`p-4 text-right font-bold ${item.type === 'income' ? 'text-green-600' : 'text-slate-900'}`}>{item.amount}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                      <h3 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">Bookkeeping Status</h3>
                      <div className="relative pt-2">
                          <div className="flex items-center justify-between mb-2"><span className="text-sm font-medium text-slate-700">October Closing</span><span className="text-sm font-bold text-sky-600">65%</span></div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-4"><div className="bg-sky-500 h-full w-[65%] rounded-full"></div></div>
                          <p className="text-xs text-slate-400">Estimated completion: Oct 30th</p>
                      </div>
                    </div>
                    <div className="bg-orange-50 rounded-2xl border border-orange-100 p-6">
                        <div className="flex items-center gap-3 mb-3"><Bell className="text-orange-600" size={20} /><h3 className="font-bold text-orange-800">Needs Attention</h3></div>
                        <ul className="space-y-3">
                           <li className="flex items-center gap-2 text-sm text-orange-900"><div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>Uncategorized transaction ($450)</li>
                           <li className="flex items-center gap-2 text-sm text-orange-900"><div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>Missing receipt for Oct 12</li>
                        </ul>
                        <button className="mt-4 w-full py-2 bg-white border border-orange-200 text-orange-700 font-bold text-sm rounded-lg hover:bg-orange-100">Resolve Now</button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'documents' && (
               <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center h-full flex flex-col justify-center items-center">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6"><UploadCloud className="text-slate-400" size={40} /></div>
                  <h2 className="text-xl font-bold text-slate-900">Upload Documents</h2>
                  <p className="text-slate-500 mt-2 max-w-md mx-auto">Drag and drop files here, or click to browse. Supported files: PDF, PNG, JPG, CSV.</p>
                  <button className="mt-8 px-6 py-3 bg-sky-600 text-white rounded-xl font-bold hover:bg-sky-700 transition-colors">Browse Files</button>
               </div>
            )}

            {activeTab === 'reports' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                    <h3 className="text-lg font-bold text-slate-900 mb-6">Financial Reports</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-4"><div className="p-3 bg-blue-50 rounded-lg"><PieChart className="text-blue-600" size={24} /></div><div><p className="font-bold text-slate-900">Profit & Loss Statement</p><p className="text-sm text-slate-500">October 2023</p></div></div>
                            <button className="text-sky-600 font-bold text-sm">Download PDF</button>
                        </div>
                        <div className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                            <div className="flex items-center gap-4"><div className="p-3 bg-green-50 rounded-lg"><BarChart3 className="text-green-600" size={24} /></div><div><p className="font-bold text-slate-900">Balance Sheet</p><p className="text-sm text-slate-500">Q3 2023</p></div></div>
                            <button className="text-sky-600 font-bold text-sm">Download PDF</button>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'settings' && (
                <div className="max-w-2xl">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                        <h3 className="text-xl font-bold text-slate-900 mb-6">Account Settings</h3>
                        <div className="flex items-center gap-4 mb-8">
                            {user?.photoURL ? (
                                <img 
                                    src={user.photoURL} 
                                    alt={user.displayName} 
                                    className="w-16 h-16 rounded-full border border-slate-200 object-cover"
                                />
                            ) : (
                                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                                    <User size={32} />
                                </div>
                            )}
                            <div><p className="font-bold text-slate-900 text-lg">{user?.displayName || 'User Name'}</p><p className="text-slate-500">{user?.email}</p></div>
                        </div>
                        <div className="space-y-6">
                            <div className="pt-6 border-t border-slate-100">
                                <h4 className="font-bold text-slate-900 mb-4">Support</h4>
                                <button className="flex items-center gap-3 text-slate-600 hover:text-sky-600 transition-colors w-full p-2 rounded-lg hover:bg-slate-50"><Mail size={18} /> Contact Support</button>
                                <button className="flex items-center gap-3 text-slate-600 hover:text-sky-600 transition-colors w-full p-2 rounded-lg hover:bg-slate-50 mt-2"><Phone size={18} /> Call Accountant</button>
                            </div>
                            <div className="pt-6 border-t border-slate-100">
                                <h4 className="font-bold text-slate-900 mb-4">Session</h4>
                                <button onClick={onLogout} className="flex items-center gap-3 text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors w-full p-3 rounded-lg font-medium border border-red-100"><LogOut size={20} /> Sign Out of Account</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}