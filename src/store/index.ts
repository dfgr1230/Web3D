import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { User, Project, Hotspot, Asset, FileUpload } from "@/types";

// UI State
interface UIState {
  sidebarOpen: boolean;
  theme: "light" | "dark" | "system";
  language: "es" | "en";
  notifications: Notification[];
  modals: {
    createProject: boolean;
    uploadAsset: boolean;
    settings: boolean;
    help: boolean;
  };
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: "light" | "dark" | "system") => void;
  setLanguage: (language: "es" | "en") => void;
  addNotification: (notification: Omit<Notification, "id">) => void;
  removeNotification: (id: string) => void;
  setModal: (modal: keyof UIState["modals"], open: boolean) => void;
}

// Editor State
interface EditorState {
  currentProject: Project | null;
  selectedHotspot: Hotspot | null;
  selectedAsset: Asset | null;
  viewMode: "360" | "3d" | "scenario";
  zoom: number;
  rotation: { x: number; y: number; z: number };
  isEditing: boolean;
  isFullscreen: boolean;
  setCurrentProject: (project: Project | null) => void;
  setSelectedHotspot: (hotspot: Hotspot | null) => void;
  setSelectedAsset: (asset: Asset | null) => void;
  setViewMode: (mode: "360" | "3d" | "scenario") => void;
  setZoom: (zoom: number) => void;
  setRotation: (rotation: { x: number; y: number; z: number }) => void;
  setIsEditing: (editing: boolean) => void;
  setIsFullscreen: (fullscreen: boolean) => void;
}

// Upload State
interface UploadState {
  uploads: FileUpload[];
  isUploading: boolean;
  addUpload: (upload: FileUpload) => void;
  updateUpload: (id: string, updates: Partial<FileUpload>) => void;
  removeUpload: (id: string) => void;
  setIsUploading: (uploading: boolean) => void;
  clearUploads: () => void;
}

// AI State
interface AIState {
  isProcessing: boolean;
  processingType: "hotspot_detection" | "translation" | "description" | null;
  processingProgress: number;
  setIsProcessing: (processing: boolean) => void;
  setProcessingType: (
    type: "hotspot_detection" | "translation" | "description" | null
  ) => void;
  setProcessingProgress: (progress: number) => void;
}

// Analytics State
interface AnalyticsState {
  events: AnalyticsEvent[];
  isTracking: boolean;
  addEvent: (event: Omit<AnalyticsEvent, "id" | "timestamp">) => void;
  setIsTracking: (tracking: boolean) => void;
  clearEvents: () => void;
}

// Notification type
interface Notification {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title: string;
  message: string;
  duration?: number;
}

// Analytics Event type
interface AnalyticsEvent {
  id: string;
  projectId: string;
  event: "view" | "click" | "interaction" | "quiz_answer" | "time_spent";
  data: Record<string, unknown> | null;
  timestamp: Date;
}

// Combined Store
interface AppStore
  extends UIState,
    EditorState,
    UploadState,
    AIState,
    AnalyticsState {
  // User state
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  setIsAuthenticated: (authenticated: boolean) => void;

  // Projects state
  projects: Project[];
  isLoadingProjects: boolean;
  setProjects: (projects: Project[]) => void;
  addProject: (project: Project) => void;
  createProject: (projectData: {
    title: string;
    type: "IMAGE_360" | "MODEL_3D" | "SCENARIO";
    description: string;
    userId: string;
    settings: Record<string, unknown>;
  }) => Promise<Project>;
  updateProject: (id: string, updates: Partial<Project>) => void;
  removeProject: (id: string) => void;
  setIsLoadingProjects: (loading: boolean) => void;
}

export const useAppStore = create<AppStore>()(
  devtools(
    persist(
      (set, get) => ({
        // UI State
        sidebarOpen: false,
        theme: "system",
        language: "es",
        notifications: [],
        modals: {
          createProject: false,
          uploadAsset: false,
          settings: false,
          help: false,
        },
        setSidebarOpen: open => set({ sidebarOpen: open }),
        setTheme: theme => set({ theme }),
        setLanguage: language => set({ language }),
        addNotification: notification => {
          const id = Math.random().toString(36).substr(2, 9);
          const newNotification = { ...notification, id };
          set(state => ({
            notifications: [...state.notifications, newNotification],
          }));

          // Auto remove notification after duration
          if (notification.duration !== 0) {
            setTimeout(() => {
              get().removeNotification(id);
            }, notification.duration || 5000);
          }
        },
        removeNotification: id =>
          set(state => ({
            notifications: state.notifications.filter(n => n.id !== id),
          })),
        setModal: (modal, open) =>
          set(state => ({
            modals: { ...state.modals, [modal]: open },
          })),

        // Editor State
        currentProject: null,
        selectedHotspot: null,
        selectedAsset: null,
        viewMode: "360",
        zoom: 1,
        rotation: { x: 0, y: 0, z: 0 },
        isEditing: false,
        isFullscreen: false,
        setCurrentProject: project => set({ currentProject: project }),
        setSelectedHotspot: hotspot => set({ selectedHotspot: hotspot }),
        setSelectedAsset: asset => set({ selectedAsset: asset }),
        setViewMode: mode => set({ viewMode: mode }),
        setZoom: zoom => set({ zoom }),
        setRotation: rotation => set({ rotation }),
        setIsEditing: editing => set({ isEditing: editing }),
        setIsFullscreen: fullscreen => set({ isFullscreen: fullscreen }),

        // Upload State
        uploads: [],
        isUploading: false,
        addUpload: upload =>
          set(state => ({
            uploads: [...state.uploads, upload],
          })),
        updateUpload: (id, updates) =>
          set(state => ({
            uploads: state.uploads.map(upload =>
              upload.file.name === id ? { ...upload, ...updates } : upload
            ),
          })),
        removeUpload: id =>
          set(state => ({
            uploads: state.uploads.filter(upload => upload.file.name !== id),
          })),
        setIsUploading: uploading => set({ isUploading: uploading }),
        clearUploads: () => set({ uploads: [] }),

        // AI State
        isProcessing: false,
        processingType: null,
        processingProgress: 0,
        setIsProcessing: processing => set({ isProcessing: processing }),
        setProcessingType: type => set({ processingType: type }),
        setProcessingProgress: progress =>
          set({ processingProgress: progress }),

        // Analytics State
        events: [],
        isTracking: true,
        addEvent: event => {
          const id = Math.random().toString(36).substr(2, 9);
          const newEvent = { ...event, id, timestamp: new Date() };
          set(state => ({
            events: [...state.events, newEvent],
          }));
        },
        setIsTracking: tracking => set({ isTracking: tracking }),
        clearEvents: () => set({ events: [] }),

        // User State
        user: null,
        isAuthenticated: false,
        setUser: user => set({ user, isAuthenticated: !!user }),
        setIsAuthenticated: authenticated =>
          set({ isAuthenticated: authenticated }),

        // Projects State
        projects: [],
        isLoadingProjects: false,
        setProjects: projects => set({ projects }),
        addProject: project =>
          set(state => ({
            projects: [...state.projects, project],
          })),
        createProject: async projectData => {
          const newProject: Project = {
            id: `project_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            title: projectData.title,
            type: projectData.type,
            description: projectData.description,
            userId: projectData.userId,
            status: "DRAFT",
            createdAt: new Date(),
            updatedAt: new Date(),
            settings: projectData.settings,
            assets: [],
            hotspots: [],
            analytics: [],
          };

          set(state => ({
            projects: [...state.projects, newProject],
          }));

          return newProject;
        },
        updateProject: (id, updates) =>
          set(state => ({
            projects: state.projects.map(project =>
              project.id === id ? { ...project, ...updates } : project
            ),
          })),
        removeProject: id =>
          set(state => ({
            projects: state.projects.filter(project => project.id !== id),
          })),
        setIsLoadingProjects: loading => set({ isLoadingProjects: loading }),
      }),
      {
        name: "plataforma-3d-storage",
        partialize: state => ({
          theme: state.theme,
          language: state.language,
          user: state.user,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    ),
    {
      name: "plataforma-3d-store",
    }
  )
);

// Selectors for better performance
export const useUI = () =>
  useAppStore(state => ({
    sidebarOpen: state.sidebarOpen,
    theme: state.theme,
    language: state.language,
    notifications: state.notifications,
    modals: state.modals,
    setSidebarOpen: state.setSidebarOpen,
    setTheme: state.setTheme,
    setLanguage: state.setLanguage,
    addNotification: state.addNotification,
    removeNotification: state.removeNotification,
    setModal: state.setModal,
  }));

export const useEditor = () =>
  useAppStore(state => ({
    currentProject: state.currentProject,
    selectedHotspot: state.selectedHotspot,
    selectedAsset: state.selectedAsset,
    viewMode: state.viewMode,
    zoom: state.zoom,
    rotation: state.rotation,
    isEditing: state.isEditing,
    isFullscreen: state.isFullscreen,
    setCurrentProject: state.setCurrentProject,
    setSelectedHotspot: state.setSelectedHotspot,
    setSelectedAsset: state.setSelectedAsset,
    setViewMode: state.setViewMode,
    setZoom: state.setZoom,
    setRotation: state.setRotation,
    setIsEditing: state.setIsEditing,
    setIsFullscreen: state.setIsFullscreen,
  }));

export const useUpload = () =>
  useAppStore(state => ({
    uploads: state.uploads,
    isUploading: state.isUploading,
    addUpload: state.addUpload,
    updateUpload: state.updateUpload,
    removeUpload: state.removeUpload,
    setIsUploading: state.setIsUploading,
    clearUploads: state.clearUploads,
  }));

export const useAI = () =>
  useAppStore(state => ({
    isProcessing: state.isProcessing,
    processingType: state.processingType,
    processingProgress: state.processingProgress,
    setIsProcessing: state.setIsProcessing,
    setProcessingType: state.setProcessingType,
    setProcessingProgress: state.setProcessingProgress,
  }));

export const useAnalytics = () =>
  useAppStore(state => ({
    events: state.events,
    isTracking: state.isTracking,
    addEvent: state.addEvent,
    setIsTracking: state.setIsTracking,
    clearEvents: state.clearEvents,
  }));

export const useUser = () =>
  useAppStore(state => ({
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    setUser: state.setUser,
    setIsAuthenticated: state.setIsAuthenticated,
  }));

export const useProjects = () =>
  useAppStore(state => ({
    projects: state.projects,
    isLoadingProjects: state.isLoadingProjects,
    setProjects: state.setProjects,
    addProject: state.addProject,
    updateProject: state.updateProject,
    removeProject: state.removeProject,
    setIsLoadingProjects: state.setIsLoadingProjects,
  }));
