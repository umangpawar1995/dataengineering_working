import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkUploadSection = ({ onUpload }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFile(e?.dataTransfer?.files?.[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e?.target?.files && e?.target?.files?.[0]) {
      handleFile(e?.target?.files?.[0]);
    }
  };

  const handleFile = async (file) => {
    const allowedTypes = [
      'text/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ];

    if (!allowedTypes?.includes(file?.type)) {
      setUploadStatus({
        type: 'error',
        message: 'Please upload a CSV or Excel file'
      });
      return;
    }

    setUploadStatus({ type: 'uploading', message: 'Processing file...' });
    setUploadProgress(0);

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    try {
      // Simulate file processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      // Mock validation results
      const mockResults = {
        totalRows: 150,
        validRows: 142,
        errors: [
          { row: 15, error: 'Missing required field: question_text' },
          { row: 23, error: 'Invalid category: DataScience (should be Data Science)' },
          { row: 67, error: 'Duplicate question detected' },
          { row: 89, error: 'Answer text exceeds maximum length' },
          { row: 134, error: 'Missing required field: difficulty_level' }
        ]
      };

      setUploadStatus({
        type: 'success',
        message: `Successfully processed ${mockResults?.validRows} out of ${mockResults?.totalRows} questions`,
        results: mockResults
      });

      if (onUpload) {
        onUpload(mockResults);
      }
    } catch (error) {
      clearInterval(progressInterval);
      setUploadStatus({
        type: 'error',
        message: 'Failed to process file. Please try again.'
      });
    }
  };

  const downloadTemplate = () => {
    // Mock CSV template download
    const csvContent = `question_text,answer_text,category,difficulty_level,tags
"What is a data warehouse?","A data warehouse is a centralized repository...","Data Warehousing","Beginner","warehouse,etl,olap" "Explain ACID properties","ACID stands for Atomicity, Consistency...","SQL","Intermediate","database,transactions,acid"`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'questions_template.csv';
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Bulk Question Upload</h3>
        <Button
          variant="outline"
          size="sm"
          iconName="Download"
          iconPosition="left"
          onClick={downloadTemplate}
        >
          Download Template
        </Button>
      </div>
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-smooth ${
          dragActive 
            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,.xlsx,.xls"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <div className="space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Icon name="Upload" size={32} className="text-primary" />
          </div>
          <div>
            <p className="text-foreground font-medium mb-2">
              Drop your CSV or Excel file here, or click to browse
            </p>
            <p className="text-text-secondary text-sm">
              Supports .csv, .xlsx, and .xls files up to 10MB
            </p>
          </div>
          <Button
            variant="outline"
            iconName="FolderOpen"
            iconPosition="left"
            onClick={() => fileInputRef?.current?.click()}
          >
            Choose File
          </Button>
        </div>
      </div>
      {/* Upload Progress */}
      {uploadStatus?.type === 'uploading' && (
        <div className="mt-6 p-4 bg-muted rounded-lg">
          <div className="flex items-center space-x-3 mb-3">
            <Icon name="Loader2" size={20} className="text-primary animate-spin" />
            <span className="text-foreground font-medium">{uploadStatus?.message}</span>
          </div>
          <div className="w-full bg-border rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
          <p className="text-sm text-text-secondary mt-2">{uploadProgress}% complete</p>
        </div>
      )}
      {/* Upload Results */}
      {uploadStatus?.type === 'success' && uploadStatus?.results && (
        <div className="mt-6 p-4 bg-success/10 border border-success/20 rounded-lg">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name="CheckCircle" size={20} className="text-success" />
            <span className="text-success font-medium">{uploadStatus?.message}</span>
          </div>
          
          {uploadStatus?.results?.errors?.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Validation Errors:</h4>
              <div className="max-h-32 overflow-y-auto space-y-2">
                {uploadStatus?.results?.errors?.map((error, index) => (
                  <div key={index} className="flex items-start space-x-2 text-sm">
                    <span className="text-error font-medium">Row {error?.row}:</span>
                    <span className="text-text-secondary">{error?.error}</span>
                  </div>
                ))}
              </div>
              <div className="flex space-x-3 mt-4">
                <Button variant="default" size="sm">
                  Import Valid Questions
                </Button>
                <Button variant="outline" size="sm">
                  Download Error Report
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
      {/* Upload Error */}
      {uploadStatus?.type === 'error' && (
        <div className="mt-6 p-4 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="AlertCircle" size={20} className="text-error" />
            <span className="text-error font-medium">{uploadStatus?.message}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default BulkUploadSection;