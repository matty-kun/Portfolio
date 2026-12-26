import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { ResumeContext } from './context/ResumeContext.tsx'
import { LocalResumeRepository } from './infrastructure/repositories/LocalResumeRepository.ts'
import { GetResumeUseCase } from './application/usecases/GetResumeUseCase.ts'

// Composition root — infrastructure is wired here, not inside components
const repository = new LocalResumeRepository();
const getResumeUseCase = new GetResumeUseCase(repository);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ResumeContext.Provider value={{ getResumeUseCase }}>
      <App />
      <Analytics />
      <SpeedInsights />
    </ResumeContext.Provider>
  </StrictMode>,
)
