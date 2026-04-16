import React, { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  ChevronRight,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Circle,
  Target,
  Calendar,
  UserCheck,
  CheckSquare,
  ListTodo,
  ArrowLeft
} from 'lucide-react';
import Pagination from './shared/Pagination';

interface TasksPageProps {
  onSectionChange: (section: string, entityId?: number, filter?: string) => void;
  initialFilter?: string;
}

const TasksPage: React.FC<TasksPageProps> = ({ onSectionChange, initialFilter }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState(initialFilter || 'all-open');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeFilter, priorityFilter, statusFilter]);

  const filterOptions = [
    { id: 'all-open', label: 'All Open Tasks', icon: ListTodo, count: 43 },
    { id: 'my-tasks', label: 'My Assigned Tasks', icon: Target, count: 12 },
    { id: 'due-week', label: 'Due This Week', icon: Calendar, count: 8 },
    { id: 'overdue', label: 'Overdue Items', icon: AlertTriangle, count: 5 },
    { id: 'approval', label: 'Awaiting My Approval', icon: UserCheck, count: 3 },
    { id: 'in-progress', label: 'In Progress', icon: CheckSquare, count: 15 },
    { id: 'critical', label: 'Critical', icon: AlertTriangle, count: 7 }
  ];

  const tasks = [
    {
      id: 1,
      title: 'Annual Return Filing',
      entity: 'TechCorp Holdings Ltd',
      entityId: 1,
      dueDate: '2025-03-15',
      priority: 'Critical',
      status: 'Overdue',
      assignee: 'John Doe',
      type: 'Filing',
      description: 'Annual return is overdue by 3 days'
    },
    {
      id: 2,
      title: 'KYC Documentation Review',
      entity: 'Global Investment Trust',
      entityId: 2,
      dueDate: '2025-03-14',
      priority: 'High',
      status: 'In Progress',
      assignee: 'John Doe',
      type: 'Compliance',
      description: 'Review and update expired KYC documents'
    },
    {
      id: 3,
      title: 'Director Resignation Filing',
      entity: 'Acme Subsidiary',
      entityId: 3,
      dueDate: '2025-03-16',
      priority: 'High',
      status: 'Pending',
      assignee: 'Jane Wilson',
      type: 'Filing',
      description: 'File director resignation with authorities'
    },
    {
      id: 4,
      title: 'Board Meeting Preparation',
      entity: 'TechCorp Holdings Ltd',
      entityId: 1,
      dueDate: '2025-03-15',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'John Doe',
      type: 'Meeting',
      description: 'Prepare agenda and materials for board meeting'
    },
    {
      id: 5,
      title: 'Tax Filing Submission',
      entity: 'Panda Limited',
      entityId: 4,
      dueDate: '2025-03-16',
      priority: 'High',
      status: 'Pending',
      assignee: 'John Doe',
      type: 'Filing',
      description: 'Submit quarterly tax filing'
    },
    {
      id: 6,
      title: 'New Director Appointment Approval',
      entity: 'Globex Corporation',
      entityId: 3,
      dueDate: '2025-03-17',
      priority: 'Medium',
      status: 'Awaiting Approval',
      assignee: 'John Doe',
      type: 'Approval',
      description: 'Approve or reject new director appointment'
    },
    {
      id: 7,
      title: 'UBO Confirmation',
      entity: 'Global Investment Trust',
      entityId: 2,
      dueDate: '2025-03-17',
      priority: 'Medium',
      status: 'Pending',
      assignee: 'Sarah Chen',
      type: 'Compliance',
      description: 'Confirm ultimate beneficial owners'
    },
    {
      id: 8,
      title: 'AGM Preparation',
      entity: 'Jenkins Inc',
      entityId: 5,
      dueDate: '2025-03-18',
      priority: 'Medium',
      status: 'Pending',
      assignee: 'Mike Brown',
      type: 'Meeting',
      description: 'Prepare for annual general meeting'
    },
    {
      id: 9,
      title: 'Regulatory Fee Payment',
      entity: 'Mangoes Ltd',
      entityId: 6,
      dueDate: '2025-03-19',
      priority: 'Low',
      status: 'Pending',
      assignee: 'Jane Wilson',
      type: 'Compliance',
      description: 'Pay annual regulatory fee'
    },
    {
      id: 10,
      title: 'Board Resolution Review',
      entity: 'Panda Limited',
      entityId: 4,
      dueDate: '2025-03-20',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'John Doe',
      type: 'Document Review',
      description: 'Review 3 board resolutions for approval'
    }
  ];

  const filteredTasks = tasks.filter(task => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.entity.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
    const matchesStatus = statusFilter === 'All' || task.status === statusFilter;

    let matchesActiveFilter = true;
    if (activeFilter === 'my-tasks') {
      matchesActiveFilter = task.assignee === 'John Doe';
    } else if (activeFilter === 'overdue') {
      matchesActiveFilter = task.status === 'Overdue';
    } else if (activeFilter === 'approval') {
      matchesActiveFilter = task.status === 'Awaiting Approval';
    } else if (activeFilter === 'in-progress') {
      matchesActiveFilter = task.status === 'In Progress';
    } else if (activeFilter === 'critical') {
      matchesActiveFilter = task.priority === 'Critical' || task.status === 'Overdue';
    } else if (activeFilter === 'due-week') {
      const dueDate = new Date(task.dueDate);
      const today = new Date();
      const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
      matchesActiveFilter = dueDate >= today && dueDate <= weekFromNow;
    }

    return matchesSearch && matchesPriority && matchesStatus && matchesActiveFilter;
  });

  const paginatedTasks = filteredTasks.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'High':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Overdue':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'In Progress':
        return <Circle className="w-4 h-4 text-blue-600" />;
      case 'Pending':
        return <Clock className="w-4 h-4 text-gray-600" />;
      case 'Awaiting Approval':
        return <UserCheck className="w-4 h-4 text-purple-600" />;
      default:
        return <Circle className="w-4 h-4 text-gray-600" />;
    }
  };

  const activeFilterData = filterOptions.find(f => f.id === activeFilter);

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="bg-slate-700 text-white px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onSectionChange('dashboard')}
              className="p-2 hover:bg-slate-600 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-semibold">Tasks</h1>
              <p className="text-gray-300 text-sm mt-1">
                {activeFilterData?.label || 'All Tasks'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          {filterOptions.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  isActive
                    ? 'bg-blue-50 border-blue-500 shadow-md'
                    : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-600'}`} />
                  <span className={`text-2xl font-bold ${isActive ? 'text-blue-600' : 'text-gray-900'}`}>
                    {filter.count}
                  </span>
                </div>
                <div className={`text-sm font-medium text-left ${isActive ? 'text-blue-900' : 'text-gray-700'}`}>
                  {filter.label}
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search tasks or entities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>All</option>
                <option>Critical</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>All</option>
                <option>Pending</option>
                <option>In Progress</option>
                <option>Overdue</option>
                <option>Awaiting Approval</option>
              </select>

              <button className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Task
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Entity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Due Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Assignee
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedTasks.map((task) => (
                  <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{task.title}</div>
                        <div className="text-xs text-gray-500 mt-1">{task.type}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div
                        className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer font-medium"
                        onClick={() => onSectionChange('entity-detail', task.entityId)}
                      >
                        {task.entity}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{task.dueDate}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(task.status)}
                        <span className="text-sm text-gray-900">{task.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {task.assignee}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => onSectionChange('entity-detail', task.entityId)}
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredTasks.length === 0 && (
            <div className="p-12 text-center">
              <ListTodo className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
              <p className="text-gray-600">Try adjusting your filters or search criteria</p>
            </div>
          )}

          {filteredTasks.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalItems={filteredTasks.length}
              rowsPerPage={rowsPerPage}
              onPageChange={setCurrentPage}
              onRowsPerPageChange={(rows) => { setRowsPerPage(rows); setCurrentPage(1); }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default TasksPage;
