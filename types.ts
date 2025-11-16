export enum ProcessingState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  ANALYZING = 'ANALYZING',
  ENHANCING = 'ENHANCING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export interface EnhancedDocument {
  imageUri: string;
}
