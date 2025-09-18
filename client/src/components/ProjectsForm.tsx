import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, GripVertical, X } from "lucide-react";
import { Project } from "@/types/cv";
import { useState } from "react";

interface ProjectsFormProps {
  data: Project[];
  onChange: (data: Project[]) => void;
}

export function ProjectsForm({ data, onChange }: ProjectsFormProps) {
  const [newTech, setNewTech] = useState<{ [key: string]: string }>({});

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: "",
      description: "",
      technologies: [],
      link: "",
      startDate: "",
      endDate: "",
      current: false,
    };
    onChange([...data, newProject]);
  };

  const updateProject = (id: string, field: keyof Project, value: any) => {
    onChange(
      data.map((project) =>
        project.id === id ? { ...project, [field]: value } : project
      )
    );
  };

  const removeProject = (id: string) => {
    onChange(data.filter((project) => project.id !== id));
  };

  const addTechnology = (projectId: string) => {
    const tech = newTech[projectId]?.trim();
    if (tech) {
      const project = data.find((p) => p.id === projectId);
      if (project && !project.technologies.includes(tech)) {
        updateProject(projectId, "technologies", [...project.technologies, tech]);
        setNewTech({ ...newTech, [projectId]: "" });
      }
    }
  };

  const removeTechnology = (projectId: string, techToRemove: string) => {
    const project = data.find((p) => p.id === projectId);
    if (project) {
      updateProject(
        projectId,
        "technologies",
        project.technologies.filter((tech) => tech !== techToRemove)
      );
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle>Projects</CardTitle>
        <Button
          onClick={addProject}
          size="sm"
          data-testid="button-add-project"
          className="hover-elevate"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Project
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {data.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No projects added yet. Click "Add Project" to showcase your work.
          </div>
        ) : (
          data.map((project, index) => (
            <div
              key={project.id}
              className="border rounded-md p-4 space-y-4 hover-elevate"
              data-testid={`project-item-${project.id}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <GripVertical className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Project {index + 1}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeProject(project.id)}
                  data-testid={`button-remove-project-${project.id}`}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Project Name *</Label>
                  <Input
                    value={project.name}
                    onChange={(e) => updateProject(project.id, "name", e.target.value)}
                    placeholder="My Awesome Project"
                    data-testid={`input-project-name-${project.id}`}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Project Link</Label>
                  <Input
                    value={project.link || ""}
                    onChange={(e) => updateProject(project.id, "link", e.target.value)}
                    placeholder="https://github.com/user/project"
                    data-testid={`input-project-link-${project.id}`}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={project.description}
                  onChange={(e) => updateProject(project.id, "description", e.target.value)}
                  placeholder="Describe what this project does and your role in it..."
                  rows={3}
                  data-testid={`textarea-project-description-${project.id}`}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    type="month"
                    value={project.startDate}
                    onChange={(e) => updateProject(project.id, "startDate", e.target.value)}
                    data-testid={`input-project-start-date-${project.id}`}
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    type="month"
                    value={project.endDate}
                    onChange={(e) => updateProject(project.id, "endDate", e.target.value)}
                    disabled={project.current}
                    data-testid={`input-project-end-date-${project.id}`}
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id={`current-project-${project.id}`}
                  checked={project.current}
                  onCheckedChange={(checked) =>
                    updateProject(project.id, "current", checked)
                  }
                  data-testid={`checkbox-project-current-${project.id}`}
                />
                <Label htmlFor={`current-project-${project.id}`}>Currently working on this</Label>
              </div>

              <div className="space-y-2">
                <Label>Technologies Used</Label>
                <div className="flex space-x-2">
                  <Input
                    value={newTech[project.id] || ""}
                    onChange={(e) =>
                      setNewTech({ ...newTech, [project.id]: e.target.value })
                    }
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTechnology(project.id);
                      }
                    }}
                    placeholder="Add technology"
                    data-testid={`input-technology-${project.id}`}
                  />
                  <Button
                    onClick={() => addTechnology(project.id)}
                    size="default"
                    data-testid={`button-add-technology-${project.id}`}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                
                {project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="outline"
                        className="flex items-center gap-1 hover-elevate"
                        data-testid={`tech-badge-${project.id}-${techIndex}`}
                      >
                        {tech}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-3 w-3 p-0 hover:bg-transparent"
                          onClick={() => removeTechnology(project.id, tech)}
                          data-testid={`button-remove-tech-${project.id}-${techIndex}`}
                        >
                          <X className="h-2 w-2" />
                        </Button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}