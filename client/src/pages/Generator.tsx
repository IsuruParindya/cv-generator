import { useState } from "react";
import { CVData, PersonalInfo, Experience, Education, Project } from "@/types/cv";
import { PersonalInfoForm } from "@/components/PersonalInfoForm";
import { ExperienceForm } from "@/components/ExperienceForm";
import { EducationForm } from "@/components/EducationForm";
import { SkillsForm } from "@/components/SkillsForm";
import { ProjectsForm } from "@/components/ProjectsForm";
import { CVPreview } from "@/components/CVPreview";

export default function Generator() {
  const [cvData, setCvData] = useState<CVData>({
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      linkedin: "",
      website: "",
      summary: "",
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
  });

  const updatePersonalInfo = (personalInfo: PersonalInfo) => {
    setCvData({ ...cvData, personalInfo });
  };

  const updateExperience = (experience: Experience[]) => {
    setCvData({ ...cvData, experience });
  };

  const updateEducation = (education: Education[]) => {
    setCvData({ ...cvData, education });
  };

  const updateSkills = (skills: string[]) => {
    setCvData({ ...cvData, skills });
  };

  const updateProjects = (projects: Project[]) => {
    setCvData({ ...cvData, projects });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Forms */}
          <div className="space-y-6" data-testid="cv-forms">
            <div className="text-center lg:text-left">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Create Your Professional CV
              </h1>
              <p className="text-muted-foreground">
                Fill out the forms below and watch your CV update in real-time
              </p>
            </div>

            <PersonalInfoForm
              data={cvData.personalInfo}
              onChange={updatePersonalInfo}
            />
            
            <ExperienceForm
              data={cvData.experience}
              onChange={updateExperience}
            />
            
            <EducationForm
              data={cvData.education}
              onChange={updateEducation}
            />
            
            <SkillsForm
              data={cvData.skills}
              onChange={updateSkills}
            />
            
            <ProjectsForm
              data={cvData.projects}
              onChange={updateProjects}
            />
          </div>

          {/* Right Column - Preview */}
          <div className="lg:sticky lg:top-24 lg:h-fit" data-testid="cv-preview-column">
            <CVPreview data={cvData} />
          </div>
        </div>
      </div>
    </div>
  );
}