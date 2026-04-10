import React from 'react';
import { TrendingUp, Users, Briefcase, Building2, Award } from 'lucide-react';
import PieChart from './charts/PieChart';
import NestedDonutChart from './charts/NestedDonutChart';
import VerticalBarChart from './charts/VerticalBarChart';
import {
  dashboardSummaryData,
  entityAnalytics,
  registrationAnalytics,
  clientRankings
} from '../data/clientManagementMockData';

interface ClientManagementDashboardProps {
  onSectionChange: (section: string, entityId?: number) => void;
}

const ClientManagementDashboard: React.FC<ClientManagementDashboardProps> = ({ onSectionChange }) => {
  const renderSummaryCard = (
    icon: React.ReactNode,
    title: string,
    total: number,
    breakdown: { corporate: { count: number; percentage: number }; fund: { count: number; percentage: number }; trust: { count: number; percentage: number } }
  ) => (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
            {icon}
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-600">{title}</h3>
            <div className="text-3xl font-bold text-gray-900">{total.toLocaleString()}</div>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Corporate</span>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-semibold text-gray-900">{breakdown.corporate.count}</span>
            <span className="text-xs text-gray-500">({breakdown.corporate.percentage}%)</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Fund</span>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-semibold text-gray-900">{breakdown.fund.count}</span>
            <span className="text-xs text-gray-500">({breakdown.fund.percentage}%)</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Trust</span>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-semibold text-gray-900">{breakdown.trust.count}</span>
            <span className="text-xs text-gray-500">({breakdown.trust.percentage}%)</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRankingCard = (title: string, rankings: Array<{ rank: number; name: string; entities: number; projects: number; percentage: number }>) => (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Award className="w-5 h-5 text-amber-500" />
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      </div>
      <div className="space-y-3">
        {rankings.map((client) => (
          <div
            key={client.rank}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                {client.rank}
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">{client.name}</div>
                <div className="text-xs text-gray-500">
                  {client.entities} entities • {client.projects} projects
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-gray-900">{client.percentage}%</div>
              <div className="text-xs text-gray-500">share</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="bg-slate-700 text-white px-8 py-4 h-16 flex items-center">
        <div className="flex items-center justify-between w-full">
          <h1 className="text-xl font-semibold">Client Management Dashboard</h1>
        </div>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {renderSummaryCard(
            <Users className="w-6 h-6 text-blue-600" />,
            'Client Count',
            dashboardSummaryData.clients.total,
            dashboardSummaryData.clients.breakdown
          )}
          {renderSummaryCard(
            <Briefcase className="w-6 h-6 text-green-600" />,
            'Project Count',
            dashboardSummaryData.projects.total,
            dashboardSummaryData.projects.breakdown
          )}
          {renderSummaryCard(
            <Building2 className="w-6 h-6 text-purple-600" />,
            'Entity Count',
            dashboardSummaryData.entities.total,
            dashboardSummaryData.entities.breakdown
          )}
        </div>

        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-gray-900">Entity Analytics</h2>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            <PieChart data={entityAnalytics.entityTypes} title="Entity Types" />
            <NestedDonutChart
              innerRing={entityAnalytics.entityStatus.innerRing}
              outerRing={entityAnalytics.entityStatus.outerRing}
              title="Entity Status & Substatus"
              size={200}
            />
            <PieChart data={entityAnalytics.jurisdictionTypes} title="Jurisdiction Entity Types" />
            <PieChart data={entityAnalytics.registeredAgents} title="Registered Agent Distribution" />
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-bold text-gray-900">Registration Analytics</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <VerticalBarChart
              data={registrationAnalytics.businessRegistration}
              title="Business Registration by Jurisdiction"
            />
            <VerticalBarChart
              data={registrationAnalytics.foreignRegistration}
              title="Foreign Registration by Jurisdiction"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Award className="w-5 h-5 text-amber-600" />
            <h2 className="text-lg font-bold text-gray-900">Client Rankings (Top Clients &gt;5% Entities)</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {renderRankingCard('Corporate Clients', clientRankings.corporate)}
            {renderRankingCard('Fund Clients', clientRankings.fund)}
            {renderRankingCard('Trust Clients', clientRankings.trust)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientManagementDashboard;
