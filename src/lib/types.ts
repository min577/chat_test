export type ChatMode = 'chat' | 'diagnosis';

export interface Source {
  content: string;
  metadata: Record<string, string>;
}

export interface YoloResult {
  ready: number;
  not_ready: number;
  disease: number;
  truss: number;
}

export interface DiagnosisResult {
  disease_name?: string;
  confidence?: number;
  description?: string;
  treatment?: string;
  prevention?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  imageUrl?: string;
  sources?: Source[];
  yoloResult?: YoloResult;
  diagnosisResult?: DiagnosisResult;
  analysisType?: 'yolo' | 'vision' | 'text' | 'diagnosis';
}

export interface RagStatus {
  connected: boolean;
  docCount: number;
}

export interface ChatResponse {
  success: boolean;
  response: string;
  sources?: Source[];
  session_id: string;
  yolo_result?: YoloResult;
  vision_analysis?: Record<string, unknown>;
  analysis_type?: string;
  diagnosis_result?: DiagnosisResult;
}

export interface HealthResponse {
  status: string;
}

export interface DocCountResponse {
  count: number;
}
