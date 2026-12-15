export interface ProjectDto {
  id: string;
  templateId: string;
  name: string;
  visibility: 'private' | 'public';
  folder: string;
  runtime: 'sandbox' | 'devbox';
  vmSpec: string;
  openIn: string;
  ownerId: string;
  createdAt: string;
}

export interface SidebarEditorProps {
  project: ProjectDto;
}

export interface HeaderEditorProps {
  project: ProjectDto;
}
export interface CentreEditorProps {
  project: ProjectDto;
}

export type BottomTab = 'problems' | 'output' | 'debug-console' | 'terminal' | 'ports';