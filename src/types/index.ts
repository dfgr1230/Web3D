// User types
export interface User {
  id: string;
  email: string;
  name: string | null;
  avatar: string | null;
  plan: "FREE" | "STARTER" | "TEAM" | "ENTERPRISE";
  createdAt: Date;
  updatedAt: Date;
}

// Project types
export interface Project {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  type: "IMAGE_360" | "MODEL_3D" | "SCENARIO";
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  settings: ProjectSettings | null;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
  assets?: Asset[];
  hotspots?: Hotspot[];
  analytics?: AnalyticsEvent[];
}

export interface ProjectSettings {
  initialView?: {
    latitude: number;
    longitude: number;
    zoom: number;
  };
  controls?: {
    enableZoom: boolean;
    enablePan: boolean;
    enableRotate: boolean;
  };
  theme?: {
    primaryColor: string;
    backgroundColor: string;
    textColor: string;
  };
  accessibility?: {
    enableScreenReader: boolean;
    enableKeyboardNavigation: boolean;
    enableHighContrast: boolean;
  };
  imageUrl?: string;
}

// Asset types
export interface Asset {
  id: string;
  projectId: string;
  type: "IMAGE" | "GLB" | "VIDEO" | "AUDIO";
  url: string;
  metadata: AssetMetadata | null;
  createdAt: Date;
  project?: Project;
}

export interface AssetMetadata {
  width?: number;
  height?: number;
  size?: number;
  format?: string;
  duration?: number;
  fps?: number;
  bitrate?: number;
  channels?: number;
  sampleRate?: number;
}

// Hotspot types
export interface Hotspot {
  id: string;
  projectId: string;
  position: HotspotPosition;
  content: HotspotContent;
  settings: HotspotSettings | null;
  createdAt: Date;
  updatedAt: Date;
  project?: Project;
}

export interface HotspotPosition {
  x: number;
  y: number;
  z?: number;
}

export interface HotspotContent {
  type: "text" | "image" | "video" | "audio" | "link" | "quiz";
  title?: string;
  description?: string;
  media?: {
    url: string;
    type: "image" | "video" | "audio";
    alt?: string;
  };
  link?: {
    url: string;
    target: "_blank" | "_self";
  };
  quiz?: {
    question: string;
    options: string[];
    correctAnswer: number;
    feedback: string;
  };
}

export interface HotspotSettings {
  visible: boolean;
  interactive: boolean;
  animation?: "fade" | "slide" | "scale" | "none";
  style?: {
    backgroundColor?: string;
    borderColor?: string;
    textColor?: string;
    fontSize?: number;
    borderRadius?: number;
  };
}

// Analytics types
export interface AnalyticsEvent {
  id: string;
  projectId: string;
  event: "view" | "click" | "interaction" | "quiz_answer" | "time_spent";
  data: Record<string, unknown> | null;
  timestamp: Date;
  project?: Project;
}

// Scenario types
export interface Scenario {
  id: string;
  projectId: string;
  title: string;
  description: string | null;
  nodes: ScenarioNode[];
  settings: ScenarioSettings | null;
  createdAt: Date;
  updatedAt: Date;
  project?: Project;
}

export interface ScenarioNode {
  id: string;
  type: "content" | "quiz" | "decision" | "end";
  title: string;
  content: string;
  position: { x: number; y: number };
  connections: string[]; // IDs of connected nodes
  settings?: {
    required?: boolean;
    timeLimit?: number;
    attempts?: number;
  };
}

export interface ScenarioSettings {
  allowBacktracking: boolean;
  showProgress: boolean;
  enableScoring: boolean;
  passingScore?: number;
  timeLimit?: number;
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form types
export interface CreateProjectForm {
  title: string;
  description?: string;
  type: "IMAGE_360" | "MODEL_3D" | "SCENARIO";
}

export interface UpdateProjectForm {
  title?: string;
  description?: string;
  status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  settings?: ProjectSettings;
}

export interface CreateHotspotForm {
  position: HotspotPosition;
  content: HotspotContent;
  settings?: HotspotSettings;
}

// File upload types
export interface FileUpload {
  file: File;
  progress: number;
  status: "pending" | "uploading" | "success" | "error";
  url?: string;
  error?: string;
}

// AI Processing types
export interface AIProcessingResult {
  hotspots: Array<{
    position: HotspotPosition;
    confidence: number;
    suggestedContent: Partial<HotspotContent>;
  }>;
  description?: string;
  tags?: string[];
}

// Navigation types
export interface NavigationItem {
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  children?: NavigationItem[];
  external?: boolean;
}

// Theme types
export interface Theme {
  name: string;
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
}

// Localization types
export interface Locale {
  code: string;
  name: string;
  flag: string;
}

export interface Translation {
  [key: string]: string | Translation;
}
