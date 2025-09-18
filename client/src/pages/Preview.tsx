import { useState } from "react";
import { CVData } from "@/types/cv";
import { CVPreview } from "@/components/CVPreview";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Preview() {
  // Placeholder test data for CV
  const [cvData] = useState<CVData>({
    personalInfo: {
      fullName: "Alex Johnson",
      email: "alex.johnson@example.com",
      phone: "+1 (555) 234-5678",
      address: "San Francisco, CA",
      linkedin: "linkedin.com/in/alexjohnson",
      website: "alexjohnson.dev",
      summary: "Creative and detail-oriented UI/UX Engineer with experience in building responsive and user-friendly web interfaces. Passionate about improving user experiences and delivering high-quality designs.",
    },
    experience: [
      {
        id: "1",
        company: "PixelWorks Studio",
        position: "UI/UX Engineer",
        startDate: "2022-02",
        endDate: "",
        current: true,
        description: "Designed and implemented responsive web interfaces, collaborated with frontend developers, and optimized user flows for better engagement.",
      },
      {
        id: "2",
        company: "Creative Labs",
        position: "Front-End Developer",
        startDate: "2020-06",
        endDate: "2022-01",
        current: false,
        description: "Built interactive web components using React and Tailwind CSS, worked closely with designers to implement visual concepts into functional UIs.",
      },
    ],
    education: [
      {
        id: "1",
        institution: "State University",
        degree: "Bachelor's",
        field: "Computer Science",
        startDate: "2016-09",
        endDate: "2020-05",
        current: false,
        gpa: "3.7",
      },
    ],
    skills: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Figma",
      "Responsive Design",
      "User Research",
      "Accessibility",
      "Git",
    ],
    projects: [
      {
        id: "1",
        name: "Portfolio Website",
        description: "Created a personal portfolio to showcase UI/UX projects using React and Tailwind CSS.",
        technologies: ["React", "Tailwind CSS", "Figma"],
        link: "https://github.com/alexjohnson/portfolio",
        startDate: "2023-01",
        endDate: "2023-03",
        current: false,
      },
      {
        id: "2",
        name: "Dashboard Redesign",
        description: "Redesigned the internal dashboard for a client, improving usability and performance.",
        technologies: ["React", "Material-UI", "Figma"],
        link: "https://github.com/alexjohnson/dashboard-redesign",
        startDate: "2023-04",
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