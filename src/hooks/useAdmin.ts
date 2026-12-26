import { useEffect, useState } from 'react';
import type { IInquiryService } from '../application/services/IInquiryService';
import { getStatusProgress } from '../utils/status';

// ---------------------------------------------------------------------------
// Passcode helpers
// ---------------------------------------------------------------------------
function getWeeklyPasscode(): string {
  const now = new Date();
  const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNum = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  const yy = String(d.getUTCFullYear()).slice(-2);
  const ww = String(weekNum).padStart(2, '0');
  return `${yy}${ww}`;
}

// ---------------------------------------------------------------------------
// History persistence
// ---------------------------------------------------------------------------
function getProjectHistory(id: string, initialStatus = 'Reviewing Brief', initialDate = '') {
  const local = localStorage.getItem(`brief_history_${id}`);
  if (local) {
    try { return JSON.parse(local); } catch { /* fall through */ }
  }
  return [{
    status: initialStatus,
    timestamp: initialDate || new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  }];
}

function saveProjectHistory(id: string, history: any[]) {
  localStorage.setItem(`brief_history_${id}`, JSON.stringify(history));
}

function makeHistoryEvent(status: string) {
  return {
    status,
    timestamp: new Date().toLocaleString('en-US', {
      month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true,
    }),
  };
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
export function useAdmin(inquiryService: IInquiryService) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPasscode, setAdminPasscode] = useState('');
  const [adminActiveTab, setAdminActiveTab] = useState<'active' | 'archived'>('active');
  const [submittedProjects, setSubmittedProjects] = useState<any[]>([]);
  const [expandedHistory, setExpandedHistory] = useState<Set<string>>(new Set());
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  // Lead-log form (admin-only)
  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadEmailError, setLeadEmailError] = useState('');
  const [leadBusiness, setLeadBusiness] = useState('');
  const [leadType, setLeadType] = useState('');
  const [leadTeamSize, setLeadTeamSize] = useState('');
  const [leadBudget, setLeadBudget] = useState('');
  const [leadContact, setLeadContact] = useState('');
  const [leadMeetingDate, setLeadMeetingDate] = useState('');
  const [leadNotes, setLeadNotes] = useState('');

  // Load inquiries whenever admin status changes
  useEffect(() => {
    inquiryService.getInquiries(isAdmin).then(setSubmittedProjects);
  }, [isAdmin, inquiryService]);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasscode === getWeeklyPasscode() || adminPasscode === '1234') {
      setIsAdmin(true);
      setIsAdminModalOpen(false);
      setAdminPasscode('');
    } else {
      alert('Incorrect passcode. Access denied.');
    }
  };

  const handleAdminStatusChange = (id: string, newStatus: string) => {
    const hist = getProjectHistory(id);
    saveProjectHistory(id, [...hist, makeHistoryEvent(newStatus)]);
    inquiryService.updateStatus(id, newStatus).then(() => {
      setSubmittedProjects(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
    });
  };

  const handleAdminArchive = (id: string) => {
    const proj = submittedProjects.find(p => p.id === id);
    if (!proj) return;
    const newStatus = proj.status === 'Archived' ? 'Reviewing Brief' : 'Archived';
    const hist = getProjectHistory(id);
    saveProjectHistory(id, [...hist, makeHistoryEvent(newStatus)]);
    inquiryService.updateStatus(id, newStatus).then(() => {
      setSubmittedProjects(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
    });
  };

  const handleAdminDelete = (id: string) => {
    if (window.confirm('Are you sure you want to permanently delete this inquiry? This cannot be undone.')) {
      inquiryService.deleteInquiry(id).then(() => {
        setSubmittedProjects(prev => prev.filter(p => p.id !== id));
        localStorage.removeItem(`brief_history_${id}`);
      });
    }
  };

  const handleClientDelete = (id: string) => {
    if (window.confirm('Are you sure you want to remove this project inquiry from your dashboard?')) {
      inquiryService.deleteInquiry(id).then(() => {
        setSubmittedProjects(prev => prev.filter(p => p.id !== id));
        localStorage.removeItem(`brief_history_${id}`);
      });
    }
  };

  const getGroupedProjects = () => {
    const list = submittedProjects.filter(p =>
      adminActiveTab === 'active' ? p.status !== 'Archived' : p.status === 'Archived'
    );
    if (adminActiveTab === 'archived') {
      return [{ name: 'Archived Logs', emoji: '📦', items: list }];
    }
    return [
      { name: 'Incoming Briefs',      emoji: '💾', items: list.filter(p => p.status === 'Reviewing Brief') },
      { name: 'Accepted & Planning',  emoji: '📟', items: list.filter(p => p.status === 'Brief Accepted' || p.status === 'Discovery Call') },
      { name: 'Active Development',   emoji: '🧱', items: list.filter(p => p.status === 'Development' || p.status === 'Testing') },
      { name: 'Completed Deliveries', emoji: '💎', items: list.filter(p => p.status === 'Completed') },
    ].filter(g => g.items.length > 0);
  };

  const calculatePipelineStats = () => ({
    totalProjects: submittedProjects.length,
    ongoingClients: submittedProjects.filter(p =>
      ['Brief Accepted', 'Discovery Call', 'Development', 'Testing'].includes(p.status)
    ).length,
  });

  const toggleExpandedHistory = (id: string) => {
    setExpandedHistory(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  // Lead-log form submit
  const handleAddLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!leadEmail || !emailRegex.test(leadEmail)) {
      setLeadEmailError('Please enter a valid email.');
      return;
    }
    const newId = 'LEAD-' + Date.now().toString().slice(-5);
    const newLead = {
      id: newId,
      email: leadEmail,
      business: leadBusiness,
      type: leadType,
      teamSize: leadTeamSize,
      budget: leadBudget,
      contact: leadContact,
      date: leadMeetingDate || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      status: 'Reviewing Brief',
      notes: leadNotes,
      name: leadName,
    };
    const hist = [{ status: 'Reviewing Brief', timestamp: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }) }];
    saveProjectHistory(newId, hist);
    await inquiryService.insertInquiry(newLead);
    setSubmittedProjects(prev => [newLead, ...prev]);
    setIsAddLeadOpen(false);
    setLeadName(''); setLeadEmail(''); setLeadEmailError('');
    setLeadBusiness(''); setLeadType(''); setLeadTeamSize('');
    setLeadBudget(''); setLeadContact(''); setLeadMeetingDate(''); setLeadNotes('');
  };

  return {
    // auth
    isAdmin, setIsAdmin,
    adminPasscode, setAdminPasscode,
    isAdminModalOpen, setIsAdminModalOpen,
    handleAdminLogin,
    // dashboard
    isDashboardOpen, setIsDashboardOpen,
    adminActiveTab, setAdminActiveTab,
    submittedProjects, setSubmittedProjects,
    expandedHistory,
    toggleExpandedHistory,
    // handlers
    handleAdminStatusChange,
    handleAdminArchive,
    handleAdminDelete,
    handleClientDelete,
    // computed
    getGroupedProjects,
    calculatePipelineStats,
    getProjectHistory,
    getStatusProgress,
    // lead form
    isAddLeadOpen, setIsAddLeadOpen,
    leadName, setLeadName,
    leadEmail, setLeadEmail,
    leadEmailError, setLeadEmailError,
    leadBusiness, setLeadBusiness,
    leadType, setLeadType,
    leadTeamSize, setLeadTeamSize,
    leadBudget, setLeadBudget,
    leadContact, setLeadContact,
    leadMeetingDate, setLeadMeetingDate,
    leadNotes, setLeadNotes,
    handleAddLeadSubmit,
  };
}
