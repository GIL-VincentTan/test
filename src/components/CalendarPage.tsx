import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Filter,
  Download,
  Clock,
  MapPin,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Users
} from 'lucide-react';

interface CalendarPageProps {
  onSectionChange: (section: string, entityId?: number, filter?: string) => void;
}

const CalendarPage: React.FC<CalendarPageProps> = ({ onSectionChange }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 2));
  const [viewType, setViewType] = useState<'month' | 'list'>('month');
  const [filterType, setFilterType] = useState('All');

  const events = [
    {
      id: 1,
      date: '2025-03-15',
      time: '2:00 PM',
      title: 'Board Meeting',
      entity: 'TechCorp Holdings Ltd',
      entityId: 1,
      type: 'Meeting',
      location: 'Conference Room A',
      attendees: 3,
      priority: 'high',
      status: 'scheduled'
    },
    {
      id: 2,
      date: '2025-03-15',
      title: 'Annual Return Due',
      entity: 'TechCorp Holdings Ltd',
      entityId: 1,
      type: 'Filing',
      priority: 'critical',
      status: 'overdue'
    },
    {
      id: 3,
      date: '2025-03-16',
      title: 'Tax Filing Due',
      entity: 'Panda Limited',
      entityId: 4,
      type: 'Filing',
      priority: 'high',
      status: 'pending'
    },
    {
      id: 4,
      date: '2025-03-17',
      title: 'UBO Confirmation',
      entity: 'Global Investment Trust',
      entityId: 2,
      type: 'Compliance',
      priority: 'medium',
      status: 'pending'
    },
    {
      id: 5,
      date: '2025-03-18',
      time: '10:00 AM',
      title: 'AGM',
      entity: 'Jenkins Inc',
      entityId: 5,
      type: 'Meeting',
      location: 'Main Office',
      attendees: 15,
      priority: 'medium',
      status: 'scheduled'
    },
    {
      id: 6,
      date: '2025-03-19',
      title: 'Regulatory Fee Payment',
      entity: 'Mangoes Ltd',
      entityId: 6,
      type: 'Compliance',
      priority: 'low',
      status: 'pending'
    },
    {
      id: 7,
      date: '2025-03-20',
      title: 'Director Appointment Filing',
      entity: 'Globex Corporation',
      entityId: 3,
      type: 'Filing',
      priority: 'medium',
      status: 'pending'
    },
    {
      id: 8,
      date: '2025-03-22',
      title: 'Quarterly Report Due',
      entity: 'TechCorp Holdings Ltd',
      entityId: 1,
      type: 'Filing',
      priority: 'high',
      status: 'pending'
    },
    {
      id: 9,
      date: '2025-03-25',
      time: '3:00 PM',
      title: 'Shareholder Meeting',
      entity: 'Global Investment Trust',
      entityId: 2,
      type: 'Meeting',
      location: 'Virtual',
      attendees: 8,
      priority: 'medium',
      status: 'scheduled'
    },
    {
      id: 10,
      date: '2025-03-28',
      title: 'Compliance Review',
      entity: 'Panda Limited',
      entityId: 4,
      type: 'Compliance',
      priority: 'medium',
      status: 'pending'
    }
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const getEventsForDate = (day: number) => {
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(event => event.date === dateStr);
  };

  const filteredEvents = filterType === 'All'
    ? events
    : events.filter(event => event.type === filterType);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Meeting':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Filing':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Compliance':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Meeting':
        return <Users className="w-4 h-4" />;
      case 'Filing':
        return <FileText className="w-4 h-4" />;
      case 'Compliance':
        return <CheckCircle2 className="w-4 h-4" />;
      default:
        return <CalendarIcon className="w-4 h-4" />;
    }
  };

  const getPriorityDot = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-600';
      case 'high':
        return 'bg-orange-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const renderCalendarView = () => {
    const days = [];
    const totalCells = Math.ceil((daysInMonth + startingDayOfWeek) / 7) * 7;

    for (let i = 0; i < totalCells; i++) {
      const dayNumber = i - startingDayOfWeek + 1;
      const isValidDay = dayNumber > 0 && dayNumber <= daysInMonth;
      const dayEvents = isValidDay ? getEventsForDate(dayNumber) : [];
      const isToday = isValidDay &&
        dayNumber === new Date().getDate() &&
        currentMonth.getMonth() === new Date().getMonth() &&
        currentMonth.getFullYear() === new Date().getFullYear();

      days.push(
        <div
          key={i}
          className={`min-h-32 border border-gray-200 p-2 ${
            isValidDay ? 'bg-white' : 'bg-gray-50'
          } ${isToday ? 'ring-2 ring-blue-500' : ''}`}
        >
          {isValidDay && (
            <>
              <div className={`text-sm font-semibold mb-2 ${isToday ? 'text-blue-600' : 'text-gray-900'}`}>
                {dayNumber}
                {isToday && <span className="ml-1 text-xs">Today</span>}
              </div>
              <div className="space-y-1">
                {dayEvents.slice(0, 3).map(event => (
                  <div
                    key={event.id}
                    onClick={() => onSectionChange('entity-detail', event.entityId)}
                    className="text-xs p-1.5 rounded cursor-pointer hover:shadow-sm transition-shadow flex items-start space-x-1 bg-gray-50 hover:bg-gray-100"
                  >
                    <div className={`w-1.5 h-1.5 rounded-full mt-1 ${getPriorityDot(event.priority)}`}></div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 truncate">{event.title}</div>
                      {event.time && <div className="text-gray-600">{event.time}</div>}
                    </div>
                  </div>
                ))}
                {dayEvents.length > 3 && (
                  <div className="text-xs text-blue-600 font-medium pl-2">
                    +{dayEvents.length - 3} more
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      );
    }

    return days;
  };

  const renderListView = () => {
    const sortedEvents = [...filteredEvents].sort((a, b) => a.date.localeCompare(b.date));

    return (
      <div className="space-y-4">
        {sortedEvents.map(event => (
          <div
            key={event.id}
            className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onSectionChange('entity-detail', event.entityId)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getTypeColor(event.type)}`}>
                  {getTypeIcon(event.type)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{event.title}</h3>
                  <p className="text-sm text-blue-600 hover:text-blue-800">{event.entity}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${getPriorityDot(event.priority)}`}></div>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getTypeColor(event.type)}`}>
                  {event.type}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center text-gray-700">
                <CalendarIcon className="w-4 h-4 mr-2 text-gray-400" />
                {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
              {event.time && (
                <div className="flex items-center text-gray-700">
                  <Clock className="w-4 h-4 mr-2 text-gray-400" />
                  {event.time}
                </div>
              )}
              {event.location && (
                <div className="flex items-center text-gray-700">
                  <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                  {event.location}
                </div>
              )}
              {event.attendees && (
                <div className="flex items-center text-gray-700">
                  <Users className="w-4 h-4 mr-2 text-gray-400" />
                  {event.attendees} attendees
                </div>
              )}
            </div>

            {event.status === 'overdue' && (
              <div className="mt-3 flex items-center text-sm text-red-600 font-medium">
                <AlertTriangle className="w-4 h-4 mr-1" />
                Overdue
              </div>
            )}
          </div>
        ))}

        {sortedEvents.length === 0 && (
          <div className="p-12 text-center bg-white rounded-lg border border-gray-200">
            <CalendarIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        )}
      </div>
    );
  };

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
              <h1 className="text-2xl font-semibold">Compliance Calendar</h1>
              <p className="text-gray-300 text-sm mt-1">
                Manage deadlines, meetings, and important dates
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <button
                onClick={previousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <h2 className="text-xl font-bold text-gray-900">
                {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={() => setCurrentMonth(new Date())}
                className="px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                Today
              </button>
            </div>

            <div className="flex items-center space-x-3">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>All</option>
                <option>Meeting</option>
                <option>Filing</option>
                <option>Compliance</option>
              </select>

              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewType('month')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    viewType === 'month'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Month
                </button>
                <button
                  onClick={() => setViewType('list')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    viewType === 'list'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  List
                </button>
              </div>

              <button className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center">
                <Download className="w-4 h-4 mr-2" />
                Export
              </button>
            </div>
          </div>
        </div>

        {viewType === 'month' ? (
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
              {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
                <div key={day} className="px-4 py-3 text-center text-sm font-semibold text-gray-700 border-r border-gray-200 last:border-r-0">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {renderCalendarView()}
            </div>
          </div>
        ) : (
          renderListView()
        )}

        <div className="mt-6 bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Legend</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-600"></div>
              <span className="text-sm text-gray-700">Critical Priority</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-sm text-gray-700">High Priority</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-sm text-gray-700">Medium Priority</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-sm text-gray-700">Low Priority</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
