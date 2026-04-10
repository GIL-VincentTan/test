import React, { useState } from 'react';
import {
  Table,
  Search,
  Star,
  Clock,
  Download,
  Eye,
  Trash2,
  Play,
  X,
  CheckCircle,
  Loader,
  FileSpreadsheet,
  Layers,
  BarChart3,
  TrendingUp
} from 'lucide-react';
import { excelReportTemplates, reportHistory } from '../data/reportingMockData';

const ExcelReportsSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedTemplate, setSelectedTemplate] = useState<any | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [generationQueue, setGenerationQueue] = useState<any[]>([]);
  const [parameters, setParameters] = useState<Record<string, any>>({});

  const categories = [
    'All Categories',
    'Financial Summaries',
    'Compliance Checklists',
    'Entity Registers',
    'Task Reports',
    'AEOI Reporting Packages',
    'Analysis Dashboards',
  ];

  const complexityColors = {
    simple: 'bg-green-100 text-green-700',
    intermediate: 'bg-yellow-100 text-yellow-700',
    advanced: 'bg-red-100 text-red-700',
  };

  const filteredTemplates = excelReportTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const recentTemplates = excelReportTemplates.filter(t => t.isFavorite).slice(0, 4);

  const handleGenerateReport = () => {
    if (selectedTemplate) {
      const newReport = {
        id: Date.now(),
        templateName: selectedTemplate.name,
        parameters: { ...parameters },
        status: 'generating',
        progress: 0,
      };
      setGenerationQueue([newReport, ...generationQueue]);
      setSelectedTemplate(null);
      setParameters({});

      setTimeout(() => {
        setGenerationQueue(queue =>
          queue.map(item =>
            item.id === newReport.id ? { ...item, progress: 100, status: 'completed' } : item
          )
        );
      }, 3000);
    }
  };

  const renderTemplateModal = () => {
    if (!selectedTemplate) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{selectedTemplate.name}</h2>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-sm text-gray-500">{selectedTemplate.sheets.length} sheets</span>
                <span className="text-gray-300">•</span>
                <span className={`text-xs px-2 py-1 rounded ${complexityColors[selectedTemplate.complexity as keyof typeof complexityColors]}`}>
                  {selectedTemplate.complexity}
                </span>
              </div>
            </div>
            <button
              onClick={() => setSelectedTemplate(null)}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-auto p-6">
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full mb-2">
                {selectedTemplate.category}
              </span>
              <p className="text-gray-600 mb-4">{selectedTemplate.description}</p>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-blue-900 mb-2">Workbook Structure</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTemplate.sheets.map((sheet: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 bg-white text-blue-700 text-xs font-medium rounded-full border border-blue-200">
                      {sheet}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Report Parameters</h3>
              <div className="space-y-4">
                {selectedTemplate.parameters.includes('entity_codes') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Entity Codes <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={parameters.entity_codes || ''}
                      onChange={(e) => setParameters({ ...parameters, entity_codes: e.target.value })}
                      placeholder="e.g., ENT-001, ENT-002, ENT-003"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">Separate multiple codes with commas</p>
                  </div>
                )}

                {selectedTemplate.parameters.includes('master_file_codes') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Master File Codes <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={parameters.master_file_codes || ''}
                      onChange={(e) => setParameters({ ...parameters, master_file_codes: e.target.value })}
                      placeholder="e.g., MF-001, MF-002"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">Separate multiple codes with commas</p>
                  </div>
                )}

                {selectedTemplate.parameters.includes('jurisdiction_filter') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Jurisdiction
                    </label>
                    <select
                      value={parameters.jurisdiction_filter || ''}
                      onChange={(e) => setParameters({ ...parameters, jurisdiction_filter: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">All Jurisdictions</option>
                      <option value="singapore">Singapore</option>
                      <option value="bvi">British Virgin Islands</option>
                      <option value="cayman">Cayman Islands</option>
                      <option value="hong_kong">Hong Kong</option>
                    </select>
                  </div>
                )}

                {selectedTemplate.parameters.includes('financial_year') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Financial Year <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={parameters.financial_year || ''}
                      onChange={(e) => setParameters({ ...parameters, financial_year: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Year</option>
                      <option value="2024">FY 2024</option>
                      <option value="2023">FY 2023</option>
                      <option value="2022">FY 2022</option>
                    </select>
                  </div>
                )}

                {selectedTemplate.parameters.includes('reporting_year') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Reporting Year <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={parameters.reporting_year || ''}
                      onChange={(e) => setParameters({ ...parameters, reporting_year: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Year</option>
                      <option value="2024">2024</option>
                      <option value="2023">2023</option>
                      <option value="2022">2022</option>
                    </select>
                  </div>
                )}

                {selectedTemplate.parameters.includes('date_range') && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Start Date
                      </label>
                      <input
                        type="date"
                        value={parameters.start_date || ''}
                        onChange={(e) => setParameters({ ...parameters, start_date: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        End Date
                      </label>
                      <input
                        type="date"
                        value={parameters.end_date || ''}
                        onChange={(e) => setParameters({ ...parameters, end_date: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                )}

                {selectedTemplate.parameters.includes('status_filter') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status Filter
                    </label>
                    <select
                      value={parameters.status_filter || ''}
                      onChange={(e) => setParameters({ ...parameters, status_filter: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">All Statuses</option>
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                )}

                {selectedTemplate.parameters.includes('include_inactive') && (
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="include_inactive"
                      checked={parameters.include_inactive || false}
                      onChange={(e) => setParameters({ ...parameters, include_inactive: e.target.checked })}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-2"
                    />
                    <label htmlFor="include_inactive" className="text-sm text-gray-700">
                      Include inactive records
                    </label>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="px-6 py-4 border-t border-gray-200 flex space-x-3">
            <button
              onClick={() => setSelectedTemplate(null)}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleGenerateReport}
              className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium inline-flex items-center justify-center"
            >
              <Play className="w-5 h-5 mr-2" />
              Generate Excel Report
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (showHistory) {
    const excelReports = reportHistory.filter(r => r.type === 'Excel');

    return (
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Report History</h2>
            <p className="text-gray-600">View and download previously generated Excel reports</p>
          </div>
          <button
            onClick={() => setShowHistory(false)}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Back to Templates
          </button>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Report Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Template
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Generated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  By
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Size
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {excelReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Table className="w-5 h-5 text-green-600 mr-3" />
                      <div className="text-sm font-medium text-gray-900">{report.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {report.template}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {report.generatedDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {report.generatedBy}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {report.fileSize}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Excel Report Templates</h2>
          <p className="text-gray-600">Generate comprehensive Excel workbooks with multiple sheets and analysis</p>
        </div>
        <button
          onClick={() => setShowHistory(true)}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium inline-flex items-center"
        >
          <Clock className="w-5 h-5 mr-2" />
          View History
        </button>
      </div>

      {generationQueue.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Generation Queue</h3>
          <div className="space-y-3">
            {generationQueue.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  {item.status === 'generating' ? (
                    <Loader className="w-5 h-5 text-green-600 animate-spin" />
                  ) : (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900">{item.templateName}</div>
                  <div className="text-xs text-gray-500">
                    {item.status === 'generating' ? 'Generating workbook...' : 'Ready to download'}
                  </div>
                </div>
                {item.status === 'completed' && (
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium inline-flex items-center">
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center space-x-4 mb-6">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {recentTemplates.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Frequently Used</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template)}
                className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md hover:border-green-300 transition-all text-left"
              >
                <div className="flex items-start justify-between mb-2">
                  <Table className="w-8 h-8 text-green-600" />
                  <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1 text-sm">{template.name}</h4>
                <p className="text-xs text-gray-500 mb-1">{template.category}</p>
                <div className="flex items-center space-x-1 text-xs text-gray-400">
                  <Layers className="w-3 h-3" />
                  <span>{template.sheets.length} sheets</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <h3 className="text-lg font-semibold text-gray-900 mb-4">All Templates</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div
            key={template.id}
            className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-32 bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center relative">
              <Table className="w-16 h-16 text-green-600" />
              {template.category.includes('Dashboard') && (
                <BarChart3 className="w-8 h-8 text-green-700 absolute bottom-2 right-2" />
              )}
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-gray-900 flex-1">{template.name}</h4>
                <button className="text-gray-400 hover:text-yellow-500">
                  <Star className={`w-5 h-5 ${template.isFavorite ? 'fill-yellow-500 text-yellow-500' : ''}`} />
                </button>
              </div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                  {template.category}
                </span>
                <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${complexityColors[template.complexity as keyof typeof complexityColors]}`}>
                  {template.complexity}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{template.description}</p>
              <div className="flex items-center space-x-2 text-xs text-gray-500 mb-4">
                <Layers className="w-4 h-4" />
                <span>{template.sheets.length} sheets: {template.sheets.slice(0, 2).join(', ')}...</span>
              </div>
              <button
                onClick={() => setSelectedTemplate(template)}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium text-sm"
              >
                Generate Report
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <Table className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No templates found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {renderTemplateModal()}
    </div>
  );
};

export default ExcelReportsSection;
