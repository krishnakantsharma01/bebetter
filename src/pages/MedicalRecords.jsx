import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Upload, FileText, Download, Eye } from "lucide-react";
import { toast } from "sonner";
import { useState, useEffect } from "react";

export default function MedicalRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState(null);

  // Fetch medical records from the database
  useEffect(() => {
    fetchMedicalRecords();
  }, []);

  const fetchMedicalRecords = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem("userData") || "{}");
      const email = userData.email;
      
      if (!email) {
        toast.error("User not authenticated");
        setLoading(false);
        return;
      }

      // Updated API endpoint for getting medical records
      const response = await fetch(`https://demo.velvosoft.com/api/get_medical_record.php?email=${encodeURIComponent(email)}`);
      
      if (response.ok) {
        const data = await response.json();
        if (data.success === "true" && Array.isArray(data.records)) {
          setRecords(data.records);
        } else {
          setRecords([]);
        }
      } else {
        setRecords([]);
      }
    } catch (error) {
      console.error("Error fetching medical records:", error);
      toast.error("Failed to load medical records");
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Validate file type and size
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png'];
      const maxSize = 10 * 1024 * 1024; // 10MB
      
      if (!validTypes.includes(selectedFile.type)) {
        toast.error("Invalid file type. Please upload PDF, JPEG, or PNG files only.");
        return;
      }
      
      if (selectedFile.size > maxSize) {
        toast.error("File size exceeds 10MB limit.");
        return;
      }
      
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      // Trigger file input click
      document.getElementById('file-input').click();
      return;
    }

    try {
      const userData = JSON.parse(localStorage.getItem("userData") || "{}");
      const email = userData.email;
      
      if (!email) {
        toast.error("User not authenticated");
        return;
      }

      const formData = new FormData();
      formData.append("email", email);
      formData.append("file", file);
      formData.append("filename", file.name);
      formData.append("filetype", file.type);
      formData.append("filesize", file.size);

      // Updated API endpoint
      const response = await fetch("https://demo.velvosoft.com/api/upload_medical_recoard.php?email", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success === "true") {
        toast.success("Medical record uploaded successfully!");
        setFile(null);
        // Reset file input
        document.getElementById('file-input').value = '';
        // Refresh records
        fetchMedicalRecords();
      } else {
        throw new Error(data.error || "Upload failed");
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error(error.message || "Failed to upload medical record");
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Medical Records</h1>
          <p className="text-muted-foreground mt-1">Securely store and access your health documents</p>
        </div>
        <Button onClick={handleUpload}>
          <Upload className="h-4 w-4 mr-2" />
          Upload Record
        </Button>
        <input 
          id="file-input"
          type="file" 
          accept=".pdf,.jpeg,.jpg,.png"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Upload Area */}
      <Card className="border-dashed border-2 hover:border-primary transition-colors cursor-pointer">
        <CardContent className="flex flex-col items-center justify-center py-12" onClick={() => document.getElementById('file-input').click()}>
          <Upload className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-lg font-medium text-foreground mb-1">Upload Medical Records</p>
          <p className="text-sm text-muted-foreground">
            Click to browse or drag and drop your files here
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Supports PDF, JPEG, PNG (Max 10MB)
          </p>
          {file && (
            <div className="mt-4 p-3 bg-primary/10 rounded-lg w-full max-w-md">
              <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
              <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
              <Button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleUpload();
                }}
                size="sm" 
                className="mt-2 w-full"
              >
                Upload File
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Records List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Medical Records</CardTitle>
          <CardDescription>All your uploaded health documents</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : records.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-1">No medical records found</h3>
              <p className="text-muted-foreground">
                Upload your first medical record using the button above
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {records.map((record, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{record.filename || record.name}</p>
                      <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                        <span>{record.filetype ? record.filetype.split('/')[1].toUpperCase() : 'Document'}</span>
                        <span>•</span>
                        <span>{formatDate(record.upload_date || record.date)}</span>
                        <span>•</span>
                        <span>{formatFileSize(record.filesize || 0)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => {
                        // Updated API endpoint for viewing medical records
                        const userData = JSON.parse(localStorage.getItem("userData") || "{}");
                        const email = userData.email;
                        if (record.id && email) {
                          const viewUrl = `https://demo.velvosoft.com/api/download_medical_record.php?email=${encodeURIComponent(email)}&id=${record.id}`;
                          window.open(viewUrl, '_blank');
                        } else {
                          toast.info("Record details not available");
                        }
                      }}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => {
                        // Updated API endpoint for downloading medical records
                        const userData = JSON.parse(localStorage.getItem("userData") || "{}");
                        const email = userData.email;
                        if (record.id && email) {
                          const downloadUrl = `https://demo.velvosoft.com/api/download_medical_record.php?email=${encodeURIComponent(email)}&id=${record.id}`;
                          const link = document.createElement('a');
                          link.href = downloadUrl;
                          link.download = record.filename || 'medical-record';
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        } else {
                          toast.info("Record details not available");
                        }
                      }}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}