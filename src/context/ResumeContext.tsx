import { createContext, useContext } from 'react';
import type { GetResumeUseCase } from '../application/usecases/GetResumeUseCase';

interface ResumeContextValue {
  getResumeUseCase: GetResumeUseCase;
}

export const ResumeContext = createContext<ResumeContextValue | null>(null);

export function useResumeContext(): ResumeContextValue {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResumeContext must be used inside ResumeContext.Provider');
  return ctx;
}
