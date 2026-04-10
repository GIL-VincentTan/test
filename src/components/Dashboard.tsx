import React, { useState, useEffect } from 'react';
import {
  AlertCircle,
  Clock,
  Users as UsersIcon,
  FileCheck,
  ChevronRight,
  Target,
  Calendar as CalendarIcon,
  AlertTriangle,
  CheckSquare,
  ListTodo,
  UserCheck,
  Building2,
  User,
  Shield,
  Globe,
  TrendingUp,
  BarChart3,
  FileText,
  MapPin
} from 'lucide-react';
import { masterfileService } from '../services/masterfileService';
import { supabase } from '../lib/supabaseClient';

interface DashboardProps {
  onSectionChange: (section: string, entityId?: number | string, filter?: string) => void;
}

interface DashboardStats {
  totalMasterFiles: number;
  companies: number;
  individuals: number;
  trusts: number;
  activeMasterFiles: number;
  inactiveMasterFiles: number;
  totalAddresses: number;
  totalContacts: number;
  totalRelations: number;
  totalIdentityDetails: number;
  totalIdentityRegisters: number;
  jurisdictionBreakdown: { name: string; count: number }[];
  recentlyUpdated: { id: string; code: string; full_legal_name: string; updated_at: string; master_file_type_lookup?: any }[];
  lowCompleteness: { id: string; code: string; full_legal_name: string; data_completeness_score: number; master_file_type_lookup?: any }[];
}

const Dashboard: React.FC<DashboardProps> = ({ onSectionChange }) => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const allMasterFiles = await masterfileService.getAllMasterFiles();

      const companies = allMasterFiles.filter(m => m.master_file_type_lookup?.code === 'C').length;
      const individuals = allMasterFiles.filter(m => m.master_file_type_lookup?.code === 'I').length;
      const trusts = allMasterFiles.filter(m => m.master_file_type_lookup?.code === 'T').length;
      const activeMasterFiles = allMasterFiles.filter(m => m.status_lookup?.name === 'Active').length;
      const inactiveMasterFiles = allMasterFiles.filter(m => m.status_lookup?.name !== 'Active').length;

      const jurisdictionMap = new Map<string, number>();
      allMasterFiles.forEach(m => {
        const name = m.jurisdiction_lookup?.name || 'Unassigned';
        jurisdictionMap.set(name, (jurisdictionMap.get(name) || 0) + 1);
      });
      const jurisdictionBreakdown = Array.from(jurisdictionMap.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 8);

      const [addressResult, contactResult, relationResult, identityDetailResult, identityRegisterResult] = await Promise.all([
        supabase.from('masterfile_addresses').select('id', { count: 'exact', head: true }).eq('is_active', true),
        supabase.from('contacts').select('id', { count: 'exact', head: true }).eq('is_active', true),
        supabase.from('relations').select('id', { count: 'exact', head: true }).eq('is_active', true),
        supabase.from('identity_details').select('id', { count: 'exact', head: true }),
        supabase.from('identity_register').select('id', { count: 'exact', head: true })
      ]);

      const recentlyUpdated = [...allMasterFiles]
        .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
        .slice(0, 5);

      const lowCompleteness = [...allMasterFiles]
        .filter(m => (m.data_completeness_score || 0) < 70)
        .sort((a, b) => (a.data_completeness_score || 0) - (b.data_completeness_score || 0))
        .slice(0, 5);

      setStats({
        totalMasterFiles: allMasterFiles.length,
        companies,
        individuals,
        trusts,
        activeMasterFiles,
        inactiveMasterFiles,
        totalAddresses: addressResult.count || 0,
        totalContacts: contactResult.count || 0,
        totalRelations: relationResult.count || 0,
        totalIdentityDetails: identityDetailResult.count || 0,
        totalIdentityRegisters: identityRegisterResult.count || 0,
        jurisdictionBreakdown,
        recentlyUpdated,
        lowCompleteness
      });
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (code?: string) => {
    switch (code) {
      case 'C': return <Building2 className="w-4 h-4 text-blue-600" />;
      case 'I': return <User className="w-4 h-4 text-green-600" />;
      case 'T': return <Shield className="w-4 h-4 text-amber-600" />;
      default: return <FileText className="w-4 h-4 text-gray-400" />;
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-full">
        <div className="bg-slate-700 text-white px-8 py-4">
          <div>
            <h1 className="text-2xl font-semibold">Welcome, John Doe</h1>
            <p className="text-gray-300 text-sm mt-1">{currentDate}</p>
          </div>
        </div>
        <div className="p-8 text-center text-gray-500">Loading dashboard data...</div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="bg-gray-50 min-h-full">
        <div className="bg-slate-700 text-white px-8 py-4">
          <div>
            <h1 className="text-2xl font-semibold">Welcome, John Doe</h1>
            <p className="text-gray-300 text-sm mt-1">{currentDate}</p>
          </div>
        </div>
        <div className="p-8 text-center text-gray-500">Failed to load dashboard data.</div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="bg-slate-700 text-white px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Welcome, John Doe</h1>
            <p className="text-gray-300 text-sm mt-1">{currentDate}</p>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
          <div
            className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onSectionChange('masterfiles')}
          >
            <div className="flex items-center space-x-2 mb-2">
              <FileText className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-600">Total Records</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalMasterFiles}</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onSectionChange('masterfiles')}>
            <div className="flex items-center space-x-2 mb-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-600">Companies</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.companies}</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onSectionChange('masterfiles')}>
            <div className="flex items-center space-x-2 mb-2">
              <User className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-gray-600">Individuals</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.individuals}</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onSectionChange('masterfiles')}>
            <div className="flex items-center space-x-2 mb-2">
              <MapPin className="w-5 h-5 text-teal-600" />
              <span className="text-sm font-medium text-gray-600">Addresses</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalAddresses}</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onSectionChange('masterfiles')}>
            <div className="flex items-center space-x-2 mb-2">
              <UsersIcon className="w-5 h-5 text-amber-600" />
              <span className="text-sm font-medium text-gray-600">Relations</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalRelations}</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onSectionChange('masterfiles')}>
            <div className="flex items-center space-x-2 mb-2">
              <Shield className="w-5 h-5 text-red-600" />
              <span className="text-sm font-medium text-gray-600">ID Documents</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats.totalIdentityDetails}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Status Overview */}
            <section>
              <div className="flex items-center mb-4">
                <BarChart3 className="w-6 h-6 text-blue-600 mr-2" />
                <h2 className="text-xl font-bold text-gray-900">Master File Overview</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <h3 className="text-sm font-semibold text-gray-700 mb-4">Status Breakdown</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span className="text-sm text-gray-700">Active</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${stats.totalMasterFiles > 0 ? (stats.activeMasterFiles / stats.totalMasterFiles) * 100 : 0}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-semibold text-gray-900 w-8 text-right">{stats.activeMasterFiles}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <span className="text-sm text-gray-700">Inactive</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-red-500 h-2 rounded-full"
                            style={{ width: `${stats.totalMasterFiles > 0 ? (stats.inactiveMasterFiles / stats.totalMasterFiles) * 100 : 0}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-semibold text-gray-900 w-8 text-right">{stats.inactiveMasterFiles}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-5">
                  <h3 className="text-sm font-semibold text-gray-700 mb-4">Jurisdiction Distribution</h3>
                  <div className="space-y-2">
                    {stats.jurisdictionBreakdown.map((j, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Globe className="w-3.5 h-3.5 text-gray-400" />
                          <span className="text-sm text-gray-700">{j.name}</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">{j.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Recently Updated */}
            <section>
              <div className="flex items-center mb-4">
                <Clock className="w-6 h-6 text-green-600 mr-2" />
                <h2 className="text-xl font-bold text-gray-900">Recently Updated</h2>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="divide-y divide-gray-200">
                  {stats.recentlyUpdated.map((mf) => (
                    <div
                      key={mf.id}
                      className="px-5 py-4 hover:bg-gray-50 transition-colors cursor-pointer flex items-center justify-between group"
                      onClick={() => onSectionChange('master-file-detail', mf.code)}
                    >
                      <div className="flex items-center space-x-3">
                        {getTypeIcon(mf.master_file_type_lookup?.code)}
                        <div>
                          <div className="font-semibold text-gray-900">{mf.full_legal_name}</div>
                          <div className="text-xs text-gray-500">{mf.code}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-xs text-gray-500">
                          {new Date(mf.updated_at).toLocaleDateString('en-GB')}
                        </span>
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-5 py-3 bg-gray-50 border-t border-gray-200">
                  <button
                    onClick={() => onSectionChange('masterfiles')}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    View All Master Files →
                  </button>
                </div>
              </div>
            </section>

            {/* Data Quality */}
            {stats.lowCompleteness.length > 0 && (
              <section>
                <div className="flex items-center mb-4">
                  <AlertTriangle className="w-6 h-6 text-amber-600 mr-2" />
                  <h2 className="text-xl font-bold text-gray-900">Data Quality Alerts</h2>
                </div>
                <div className="bg-white rounded-lg border border-amber-200 overflow-hidden">
                  <div className="bg-amber-50 px-5 py-3 border-b border-amber-200">
                    <h3 className="text-sm font-semibold text-amber-900">Records with Low Data Completeness ({`<`}70%)</h3>
                  </div>
                  <div className="divide-y divide-gray-200">
                    {stats.lowCompleteness.map((mf) => (
                      <div
                        key={mf.id}
                        className="px-5 py-4 hover:bg-amber-50 transition-colors cursor-pointer flex items-center justify-between group"
                        onClick={() => onSectionChange('master-file-detail', mf.code)}
                      >
                        <div className="flex items-center space-x-3">
                          {getTypeIcon(mf.master_file_type_lookup?.code)}
                          <div>
                            <div className="font-semibold text-gray-900">{mf.full_legal_name}</div>
                            <div className="text-xs text-gray-500">{mf.code}</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-2">
                            <div className="w-20 bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  mf.data_completeness_score < 30 ? 'bg-red-500' :
                                  mf.data_completeness_score < 50 ? 'bg-orange-500' :
                                  'bg-yellow-500'
                                }`}
                                style={{ width: `${mf.data_completeness_score}%` }}
                              ></div>
                            </div>
                            <span className="text-xs font-medium text-gray-700 w-8">{mf.data_completeness_score}%</span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* Right Sidebar - Quick Navigation */}
          <div className="space-y-8">
            <section>
              <div className="flex items-center mb-4">
                <ListTodo className="w-6 h-6 text-blue-600 mr-2" />
                <h2 className="text-xl font-bold text-gray-900">Quick Navigation</h2>
              </div>
              <div className="space-y-3">
                {[
                  { id: 'masterfiles', label: 'Master Files', icon: FileText, count: stats.totalMasterFiles, section: 'masterfiles' },
                  { id: 'entities', label: 'Entities', icon: Building2, count: stats.companies + stats.trusts, section: 'entities' },
                  { id: 'clients', label: 'Clients', icon: UserCheck, count: 0, section: 'clients' },
                  { id: 'tasks', label: 'Tasks', icon: CheckSquare, count: 0, section: 'tasks' },
                  { id: 'calendar', label: 'Calendar', icon: CalendarIcon, count: 0, section: 'calendar' },
                  { id: 'reporting', label: 'Reporting', icon: BarChart3, count: 0, section: 'reporting' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onSectionChange(item.section)}
                      className="w-full bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md hover:border-blue-300 transition-all group"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                            <Icon className="w-5 h-5 text-blue-600" />
                          </div>
                          <span className="font-medium text-gray-900 text-left">{item.label}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          {item.count > 0 && (
                            <span className="text-sm font-semibold text-gray-700 bg-gray-100 px-2 py-1 rounded-full">
                              {item.count}
                            </span>
                          )}
                          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Related Data Summary */}
            <section>
              <div className="flex items-center mb-4">
                <TrendingUp className="w-6 h-6 text-green-600 mr-2" />
                <h2 className="text-xl font-bold text-gray-900">Data Summary</h2>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Active Contacts</span>
                    <span className="text-sm font-semibold text-gray-900">{stats.totalContacts}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Active Relations</span>
                    <span className="text-sm font-semibold text-gray-900">{stats.totalRelations}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Active Addresses</span>
                    <span className="text-sm font-semibold text-gray-900">{stats.totalAddresses}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Identity Documents</span>
                    <span className="text-sm font-semibold text-gray-900">{stats.totalIdentityDetails}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Identity Registers</span>
                    <span className="text-sm font-semibold text-gray-900">{stats.totalIdentityRegisters}</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
