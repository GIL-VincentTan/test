import React, { useState } from 'react';
import {
  Database,
  Columns,
  Filter,
  ArrowUpDown,
  Group,
  Eye,
  Save,
  Download,
  ChevronRight,
  ChevronLeft,
  Search,
  Check,
  FileText,
  Table,
  FileSpreadsheet,
  Plus,
  Trash2,
  GripVertical,
  Star,
  Play
} from 'lucide-react';
import { dataSourceOptions, filterOperators, dateRangePresets, mockPreviewData, savedCustomReports } from '../data/reportingMockData';

const CustomReportBuilder: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedDataSource, setSelectedDataSource] = useState<string | null>(null);
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [filters, setFilters] = useState<any[]>([]);
  const [sorting, setSorting] = useState<any[]>([]);
  const [showSavedReports, setShowSavedReports] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const steps = [
    { id: 0, name: 'Data Source', icon: Database },
    { id: 1, name: 'Fields', icon: Columns },
    { id: 2, name: 'Filters', icon: Filter },
    { id: 3, name: 'Sorting', icon: ArrowUpDown },
    { id: 4, name: 'Preview', icon: Eye },
  ];

  const getDataSourceFields = () => {
    const source = dataSourceOptions.find(ds => ds.id === selectedDataSource);
    return source?.fields || [];
  };

  const addFilter = () => {
    setFilters([...filters, { field: '', operator: 'equals', value: '', logicOperator: 'and' }]);
  };

  const removeFilter = (index: number) => {
    setFilters(filters.filter((_, i) => i !== index));
  };

  const addSort = () => {
    setSorting([...sorting, { field: '', direction: 'asc' }]);
  };

  const removeSort = (index: number) => {
    setSorting(sorting.filter((_, i) => i !== index));
  };

  const renderDataSourceStep = () => {
    const filteredSources = dataSourceOptions.filter(source =>
      source.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      source.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
      <div className="p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Data Source</h2>
          <p className="text-gray-600">Choose which module's data you want to report on</p>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search data sources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSources.map((source) => (
            <button
              key={source.id}
              onClick={() => setSelectedDataSource(source.id)}
              className={`p-6 rounded-lg border-2 transition-all text-left hover:shadow-md ${
                selectedDataSource === source.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Database className="w-6 h-6 text-blue-600" />
                </div>
                {selectedDataSource === source.id && (
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{source.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{source.description}</p>
              <div className="text-xs text-gray-500">
                {source.fieldCount} fields available
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderFieldsStep = () => {
    const fields = getDataSourceFields();
    const categories = Array.from(new Set(fields.map(f => f.category)));

    return (
      <div className="p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Fields</h2>
          <p className="text-gray-600">Choose which fields to include in your report</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Available Fields</h3>
              <button
                onClick={() => setSelectedFields(fields.map(f => f.id))}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Select All
              </button>
            </div>
            <div className="space-y-4">
              {categories.map(category => (
                <div key={category}>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">{category}</h4>
                  <div className="space-y-2">
                    {fields.filter(f => f.category === category).map(field => (
                      <label key={field.id} className="flex items-center space-x-2 hover:bg-gray-50 p-2 rounded cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedFields.includes(field.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedFields([...selectedFields, field.id]);
                            } else {
                              setSelectedFields(selectedFields.filter(id => id !== field.id));
                            }
                          }}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-900">{field.name}</span>
                        <span className="text-xs text-gray-500 px-2 py-0.5 bg-gray-100 rounded">
                          {field.type}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Selected Fields ({selectedFields.length})</h3>
              <button
                onClick={() => setSelectedFields([])}
                className="text-sm text-red-600 hover:text-red-700"
              >
                Clear All
              </button>
            </div>
            {selectedFields.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <Columns className="w-12 h-12 mx-auto mb-2" />
                <p className="text-sm">No fields selected</p>
              </div>
            ) : (
              <div className="space-y-2">
                {selectedFields.map((fieldId, index) => {
                  const field = fields.find(f => f.id === fieldId);
                  return field ? (
                    <div key={fieldId} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div className="flex items-center space-x-2">
                        <GripVertical className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-900">{field.name}</span>
                      </div>
                      <button
                        onClick={() => setSelectedFields(selectedFields.filter(id => id !== fieldId))}
                        className="text-gray-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : null;
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderFiltersStep = () => {
    const fields = getDataSourceFields();

    return (
      <div className="p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Add Filters</h2>
          <p className="text-gray-600">Filter your data to show only relevant records</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          {filters.length === 0 ? (
            <div className="text-center py-12">
              <Filter className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p className="text-gray-600 mb-4">No filters applied</p>
              <button
                onClick={addFilter}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add First Filter
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filters.map((filter, index) => (
                <div key={index}>
                  {index > 0 && (
                    <div className="flex items-center mb-2">
                      <select
                        value={filter.logicOperator}
                        onChange={(e) => {
                          const newFilters = [...filters];
                          newFilters[index].logicOperator = e.target.value;
                          setFilters(newFilters);
                        }}
                        className="px-3 py-1 border border-gray-300 rounded text-sm font-medium text-gray-700"
                      >
                        <option value="and">AND</option>
                        <option value="or">OR</option>
                      </select>
                    </div>
                  )}
                  <div className="flex items-center space-x-3">
                    <select
                      value={filter.field}
                      onChange={(e) => {
                        const newFilters = [...filters];
                        newFilters[index].field = e.target.value;
                        setFilters(newFilters);
                      }}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Field</option>
                      {fields.map(field => (
                        <option key={field.id} value={field.id}>{field.name}</option>
                      ))}
                    </select>

                    <select
                      value={filter.operator}
                      onChange={(e) => {
                        const newFilters = [...filters];
                        newFilters[index].operator = e.target.value;
                        setFilters(newFilters);
                      }}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {filterOperators.map(op => (
                        <option key={op.value} value={op.value}>{op.label}</option>
                      ))}
                    </select>

                    <input
                      type="text"
                      value={filter.value}
                      onChange={(e) => {
                        const newFilters = [...filters];
                        newFilters[index].value = e.target.value;
                        setFilters(newFilters);
                      }}
                      placeholder="Value"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button
                      onClick={() => removeFilter(index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}

              <button
                onClick={addFilter}
                className="mt-4 px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors inline-flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Another Filter
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderSortingStep = () => {
    const fields = getDataSourceFields();

    return (
      <div className="p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Configure Sorting</h2>
          <p className="text-gray-600">Set the order in which results should be displayed</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          {sorting.length === 0 ? (
            <div className="text-center py-12">
              <ArrowUpDown className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p className="text-gray-600 mb-4">No sorting configured</p>
              <button
                onClick={addSort}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Sort Level
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {sorting.map((sort, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <GripVertical className="w-5 h-5 text-gray-400" />
                    <span className="text-sm font-medium text-gray-600">Level {index + 1}</span>
                  </div>

                  <select
                    value={sort.field}
                    onChange={(e) => {
                      const newSorting = [...sorting];
                      newSorting[index].field = e.target.value;
                      setSorting(newSorting);
                    }}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Field</option>
                    {fields.map(field => (
                      <option key={field.id} value={field.id}>{field.name}</option>
                    ))}
                  </select>

                  <select
                    value={sort.direction}
                    onChange={(e) => {
                      const newSorting = [...sorting];
                      newSorting[index].direction = e.target.value;
                      setSorting(newSorting);
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                  </select>

                  <button
                    onClick={() => removeSort(index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}

              <button
                onClick={addSort}
                className="mt-4 px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors inline-flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Sort Level
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderPreviewStep = () => {
    const fields = getDataSourceFields();
    const displayFields = selectedFields.length > 0
      ? fields.filter(f => selectedFields.includes(f.id))
      : fields.slice(0, 5);

    return (
      <div className="p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Preview & Export</h2>
          <p className="text-gray-600">Review your report and choose export format</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg mb-6 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing {mockPreviewData.length} of 247 results
              </div>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50">
                  Previous
                </button>
                <button className="px-3 py-1 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50">
                  Next
                </button>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {displayFields.map(field => (
                    <th key={field.id} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {field.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {mockPreviewData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    {displayFields.map(field => (
                      <td key={field.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {(row as any)[field.id] || '-'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Options</h3>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center">
              <FileText className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <div className="font-semibold text-gray-900">PDF</div>
              <div className="text-xs text-gray-500 mt-1">Formatted document</div>
            </button>
            <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center">
              <Table className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="font-semibold text-gray-900">Excel</div>
              <div className="text-xs text-gray-500 mt-1">Editable spreadsheet</div>
            </button>
            <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center">
              <FileSpreadsheet className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="font-semibold text-gray-900">CSV</div>
              <div className="text-xs text-gray-500 mt-1">Raw data export</div>
            </button>
          </div>

          <div className="flex space-x-3">
            <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center font-medium">
              <Download className="w-5 h-5 mr-2" />
              Export Report
            </button>
            <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors inline-flex items-center font-medium">
              <Save className="w-5 h-5 mr-2" />
              Save Configuration
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (showSavedReports && currentStep === 0 && !selectedDataSource) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Custom Reports</h2>
            <p className="text-gray-600">Create new reports or run saved configurations</p>
          </div>
          <button
            onClick={() => setShowSavedReports(false)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center font-medium"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create New Report
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedCustomReports.map((report) => (
            <div key={report.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900">{report.name}</h3>
                <button className="text-gray-400 hover:text-yellow-500">
                  <Star className={`w-5 h-5 ${report.isFavorite ? 'fill-yellow-500 text-yellow-500' : ''}`} />
                </button>
              </div>
              <p className="text-sm text-gray-600 mb-4">{report.description}</p>
              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <span>Data: {report.dataSource}</span>
                <span>Last run: {report.lastRun}</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-gray-500 mb-4">
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">{report.fieldCount} fields</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded">{report.filterCount} filters</span>
              </div>
              <div className="flex space-x-2">
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center text-sm font-medium">
                  <Play className="w-4 h-4 mr-1" />
                  Run
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="w-64 bg-white border-r border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-500 uppercase mb-4">Report Steps</h3>
        <div className="space-y-2">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;

            return (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                disabled={index > 0 && !selectedDataSource}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : isCompleted
                    ? 'text-gray-700 hover:bg-gray-50'
                    : 'text-gray-400'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isActive ? 'bg-blue-600' : isCompleted ? 'bg-green-500' : 'bg-gray-200'
                }`}>
                  {isCompleted ? (
                    <Check className="w-5 h-5 text-white" />
                  ) : (
                    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                  )}
                </div>
                <span className="font-medium text-sm">{step.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-auto">
          {currentStep === 0 && renderDataSourceStep()}
          {currentStep === 1 && renderFieldsStep()}
          {currentStep === 2 && renderFiltersStep()}
          {currentStep === 3 && renderSortingStep()}
          {currentStep === 4 && renderPreviewStep()}
        </div>

        <div className="bg-white border-t border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => currentStep > 0 ? setCurrentStep(currentStep - 1) : setShowSavedReports(true)}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors inline-flex items-center"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Back
            </button>

            {currentStep < steps.length - 1 ? (
              <button
                onClick={() => setCurrentStep(currentStep + 1)}
                disabled={!selectedDataSource && currentStep === 0}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Next
                <ChevronRight className="w-5 h-5 ml-1" />
              </button>
            ) : (
              <div className="text-sm text-gray-600">
                Ready to export
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomReportBuilder;
