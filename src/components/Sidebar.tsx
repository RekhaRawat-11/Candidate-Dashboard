import { Search, Grid3X3, Users, Briefcase, Calendar, Mail, Clock, Settings, HelpCircle } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: Grid3X3, label: 'Dashboard', active: false },
    { icon: Users, label: 'Candidates', active: true },
    { icon: Briefcase, label: 'Jobs', active: false },
    { icon: Calendar, label: 'Calendar', active: false },
    { icon: Mail, label: 'Messages', active: false },
    { icon: Clock, label: 'Activity', active: false },
    { icon: Settings, label: 'Settings', active: false },
    { icon: HelpCircle, label: 'Help', active: false },
  ];

  return (
    <div className="w-64 bg-crm-blue bg-crm-sidebar text-white min-h-screen flex flex-col">
      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search Pipedrive"
            className="w-full bg-crm-sidebar-hover rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-crm-blue"
          />
        </div>
      </div>

      {/* Logo */}
      <div className="px-4 pb-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-crm-blue rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">R</span>
          </div>
          <span className="text-white font-semibold">recruit crm</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        <ul className="space-y-1 px-3">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={index}>
                <a
                  href="#"
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    item.active
                      ? 'bg-crm-blue text-white'
                      : 'text-gray-300 hover:bg-crm-sidebar-hover hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="px-4 py-4 border-t border-crm-sidebar-hover">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-crm-blue rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">PY</span>
          </div>
          <div className="flex-1">
            <p className="text-white text-sm font-medium">Phyllis Yang</p>
            <p className="text-gray-400 text-xs">Silicon Links Inc</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;