import { useState } from "react";
import { CVData } from "@/types/cv";
import { CVPreview } from "@/components/CVPreview";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Preview() {
  // TODO: In a full implementation, this would load data from localStorage or context
  const [cvData] = useState<CVData>({
    personalInfo: {
      fullName: "John Doe",
      email: "john.doe@email.com", 
      phone: "+1 (555) 123-4567",
      address: "New York, NY",
      linkedin: "linkedin.com/in/johndoe",
      website: "johndoe.com",
      summary: "Experienced software developer with 5+ years in full-stack development. Passionate about creating scalable web applications and learning new technologies.",
    },
    experience: [
      {
        id: "1",
        company: "Tech Corp",
        position: "Senior Software Developer",
        startDate: "2022-01",
        endDate: "",
        current: true,
        description: "Led development of React applications, implemented CI/CD pipelines, and mentored junior developers. Improved application performance by 40% through code optimization.",
      },
      {
        id: "2", 
        company: "StartUp Inc",
        position: "Full Stack Developer",
        startDate: "2020-06",
        endDate: "2021-12",
        current: false,
        description: "Built entire web application from scratch using React and Node.js. Collaborated with design team to create user-friendly interfaces.",
      },
    ],
    education: [
      {
        id: "1",
        institution: "University of Technology",
        degree: "Bachelor's",
        field: "Computer Science",
        startDate: "2018-09",
        endDate: "2022-05",
        current: false,
        gpa: "3.8",
      },
    ],
    skills: [
      "React",
      "TypeScript", 
      "Node.js",
      "Python",
      "MongoDB",
      "PostgreSQL",
      "Git",
      "Docker",
      "AWS",
    ],
    projects: [
      {
        id: "1",
        name: "E-commerce Platform",
        description: "Built a full-stack e-commerce solution with React frontend and Node.js backend. Implemented payment processing, inventory management, and user authentication.",
        technologies: ["React", "Node.js", "MongoDB", "Stripe"],
        link: "https://github.com/johndoe/ecommerce",
        startDate: "2023-01",
        endDate: "2023-06",
        current: false,
      },
      {
        id: "2",
        name: "Task Management App",
        description: "Developed a collaborative task management application with real-time updates and team collaboration features.",
        technologies: ["React", "Firebase", "Material-UI"],
        link: "https://github.com/johndoe/taskapp",
        startDate: "2023-07",
        endDate: "",
        current: true,
      },
    ],
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="outline"
            size="sm"
            asChild
            data-testid="button-back-to-generator"
            className="hover-elevate"
          >
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Generator
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">CV Preview</h1>
            <p className="text-muted-foreground text-sm">
              Preview-only mode - Edit your CV in the generator
            </p>
          </div>
        </div>

        <CVPreview data={cvData} />
      </div>
    </div>
  );
}