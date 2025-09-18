import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";
import { CVData } from "@/types/cv";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useRef, useState } from "react";

interface CVPreviewProps {
  data: CVData;
}

export function CVPreview({ data }: CVPreviewProps) {
  const cvRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const exportToPDF = async () => {
    if (!cvRef.current) return;
    
    setIsExporting(true);
    try {
      const canvas = await html2canvas(cvRef.current, {
        scale: 2,
        backgroundColor: "#ffffff",
        useCORS: true,
        allowTaint: true,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const fileName = data.personalInfo.fullName
        ? `${data.personalInfo.fullName.replace(/\s+/g, "_")}_CV.pdf`
        : "CV.pdf";
      
      pdf.save(fileName);
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
  };

  const hasContent = 
    data.personalInfo.fullName ||
    data.experience.length > 0 ||
    data.education.length > 0 ||
    data.skills.length > 0 ||
    data.projects.length > 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">CV Preview</h2>
        <Button
          onClick={exportToPDF}
          disabled={isExporting || !hasContent}
          data-testid="button-export-pdf"
          className="hover-elevate"
        >
          <Download className="h-4 w-4 mr-2" />
          {isExporting ? "Generating..." : "Download PDF"}
        </Button>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div
            ref={cvRef}
            className="bg-white text-black p-8 min-h-[297mm] print:min-h-0"
            data-testid="cv-preview"
          >
            {!hasContent ? (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <div className="text-center">
                  <p className="text-lg mb-2">Your CV will appear here</p>
                  <p className="text-sm">Start filling out the form to see a live preview</p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Header */}
                {data.personalInfo.fullName && (
                  <div className="text-center border-b-2 border-gray-300 pb-4">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {data.personalInfo.fullName}
                    </h1>
                    
                    <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                      {data.personalInfo.email && (
                        <div className="flex items-center gap-1">
                          <Mail className="h-4 w-4" />
                          <span>{data.personalInfo.email}</span>
                        </div>
                      )}
                      {data.personalInfo.phone && (
                        <div className="flex items-center gap-1">
                          <Phone className="h-4 w-4" />
                          <span>{data.personalInfo.phone}</span>
                        </div>
                      )}
                      {data.personalInfo.address && (
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>{data.personalInfo.address}</span>
                        </div>
                      )}
                      {data.personalInfo.linkedin && (
                        <div className="flex items-center gap-1">
                          <Linkedin className="h-4 w-4" />
                          <span>{data.personalInfo.linkedin}</span>
                        </div>
                      )}
                      {data.personalInfo.website && (
                        <div className="flex items-center gap-1">
                          <Globe className="h-4 w-4" />
                          <span>{data.personalInfo.website}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Professional Summary */}
                {data.personalInfo.summary && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-2 border-b border-gray-200 pb-1">
                      Professional Summary
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                      {data.personalInfo.summary}
                    </p>
                  </div>
                )}

                {/* Work Experience */}
                {data.experience.length > 0 && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                      Work Experience
                    </h2>
                    <div className="space-y-4">
                      {data.experience.map((exp) => (
                        <div key={exp.id} className="border-l-2 border-gray-200 pl-4">
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="text-lg font-medium text-gray-900">
                              {exp.position}
                            </h3>
                            <span className="text-sm text-gray-600">
                              {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate)}
                            </span>
                          </div>
                          <p className="text-gray-700 font-medium mb-2">{exp.company}</p>
                          {exp.description && (
                            <p className="text-gray-600 text-sm leading-relaxed">
                              {exp.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education */}
                {data.education.length > 0 && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                      Education
                    </h2>
                    <div className="space-y-3">
                      {data.education.map((edu) => (
                        <div key={edu.id} className="border-l-2 border-gray-200 pl-4">
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="text-lg font-medium text-gray-900">
                              {edu.degree} in {edu.field}
                            </h3>
                            <span className="text-sm text-gray-600">
                              {formatDate(edu.startDate)} - {edu.current ? "Present" : formatDate(edu.endDate)}
                            </span>
                          </div>
                          <p className="text-gray-700 font-medium">
                            {edu.institution}
                            {edu.gpa && <span className="text-gray-600 ml-2">GPA: {edu.gpa}</span>}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills */}
                {data.skills.length > 0 && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                      Skills
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {data.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-100 text-gray-800 rounded-md text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects */}
                {data.projects.length > 0 && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                      Projects
                    </h2>
                    <div className="space-y-4">
                      {data.projects.map((project) => (
                        <div key={project.id} className="border-l-2 border-gray-200 pl-4">
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="text-lg font-medium text-gray-900">
                              {project.name}
                              {project.link && (
                                <span className="text-sm text-blue-600 ml-2">
                                  ({project.link})
                                </span>
                              )}
                            </h3>
                            <span className="text-sm text-gray-600">
                              {formatDate(project.startDate)} - {project.current ? "Present" : formatDate(project.endDate)}
                            </span>
                          </div>
                          {project.description && (
                            <p className="text-gray-600 text-sm mb-2 leading-relaxed">
                              {project.description}
                            </p>
                          )}
                          {project.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {project.technologies.map((tech, index) => (
                                <span
                                  key={index}
                                  className="px-2 py-1 bg-gray-50 text-gray-700 rounded text-xs"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}