
export type AppStep = 'branding' | 'ideation' | 'workflow';

export const KANBAN_STATUSES = ['Idea', 'Scripting', 'Voiceover', 'Editing', 'Done'] as const;
export type KanbanStatus = typeof KANBAN_STATUSES[number];

export interface Task {
  id: string;
  title: string;
  status: KanbanStatus;
}

export interface BrandingResponse {
    names: string[];
    logoPrompt: string;
    thumbnailStylePrompt: string;
}

export interface AnalysisResponse {
    titleTemplates: string[];
    inventionCategories: string[];
}

export interface VideoIdeasResponse {
    videoIdeas: string[];
}
