import React, { useState } from 'react';
import {
  FileText,
  Search,
  Star,
  Clock,
  Download,
  Eye,
  Trash2,
  Play,
  Filter,
  X,
  Calendar,
  Building2,
  FolderOpen,
  CheckCircle,
  Loader
} from 'lucide-react';
import { wordReportTemplates, reportHistory } from '../data/reportingMockData';

const WordReportsSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedTemplate, setSelectedTemplate] = useState<any | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [generationQueue, setGenerationQueue] = useState<any[]>([]);
  const [parameters, setParameters] = useState<Record<string, string>>({});

  const categories = [
    'All Categories',
    'Compliance Reports',
    'Corporate Documents',
    'Director Resolutions',
    'Shareholder Communications',
    'AEOI Reports',
    'KYC Documentation',
    'Meeting Minutes',
  ];

  const filteredTemplates = wordReportTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const recentTemplates = wordReportTemplates.filter(t => t.isFavorite).slice(0, 4);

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
        <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">{selectedTemplate.name}</h2>
            <button
              onClick={() => setSelectedTemplate(null)}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-auto p-6">
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full mb-2">
                {selectedTemplate.category}
              </span>
              <p className="text-gray-600">{selectedTemplate.description}</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Report Parameters</h3>
              <div className="space-y-4">
                {selectedTemplate.parameters.includes('entity_code') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Entity Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={parameters.entity_code || ''}
                      onChange={(e) => setParameters({ ...parameters, entity_code: e.target.value })}
                      placeholder="e.g., ENT-2024-001"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )}

                {selectedTemplate.parameters.includes('master_file_code') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Master File Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={parameters.master_file_code || ''}
                      onChange={(e) => setParameters({ ...parameters, master_file_code: e.target.value })}
                      placeholder="e.g., MF-2024-001"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )}

                {selectedTemplate.parameters.includes('report_date') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Report Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={parameters.report_date || ''}
                      onChange={(e) => setParameters({ ...parameters, report_date: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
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

                {selectedTemplate.parameters.includes('custom_text') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Additional Notes
                    </label>
                    <textarea
                      value={parameters.custom_text || ''}
                      onChange={(e) => setParameters({ ...parameters, custom_text: e.target.value })}
                      rows={3}
                      placeholder="Enter any additional information..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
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
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium inline-flex items-center justify-center"
            >
              <Play className="w-5 h-5 mr-2" />
              Generate Report
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (showHistory) {
    const wordReports = reportHistory.filter(r => r.type === 'Word');

    return (
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Report History</h2>
            <p className="text-gray-600">View and download previously generated Word reports</p>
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
              {wordReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-blue-600 mr-3" />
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
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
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
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Word Report Templates</h2>
          <p className="text-gray-600">Select a template and generate professional Word documents</p>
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
                    <Loader className="w-5 h-5 text-blue-600 animate-spin" />
                  ) : (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900">{item.templateName}</div>
                  <div className="text-xs text-gray-500">
                    {item.status === 'generating' ? 'Generating...' : 'Ready to download'}
                  </div>
                </div>
                {item.status === 'completed' && (
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium inline-flex items-center">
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
                className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md hover:border-blue-300 transition-all text-left"
              >
                <div className="flex items-start justify-between mb-2">
                  <FileText className="w-8 h-8 text-blue-600" />
                  <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1 text-sm">{template.name}</h4>
                <p className="text-xs text-gray-500">{template.category}</p>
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
            <div className="h-32 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
              <FileText className="w-16 h-16 text-blue-600" />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-gray-900 flex-1">{template.name}</h4>
                <button className="text-gray-400 hover:text-yellow-500">
                  <Star className={`w-5 h-5 ${template.isFavorite ? 'fill-yellow-500 text-yellow-500' : ''}`} />
                </button>
              </div>
              <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded mb-2">
                {template.category}
              </span>
              <p className="text-sm text-gray-600 mb-4">{template.description}</p>
              <button
                onClick={() => setSelectedTemplate(template)}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
              >
                Generate Report
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No templates found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {renderTemplateModal()}
    </div>
  );
};

export default WordReportsSection;
