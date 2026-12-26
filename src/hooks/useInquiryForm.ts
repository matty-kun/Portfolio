import { useState } from 'react';
import type { IInquiryService } from '../application/services/IInquiryService';

export function useInquiryForm(inquiryService: IInquiryService) {
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState(false);
  const [formStep, setFormStep] = useState(1);
  const [emailError, setEmailError] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryBusiness, setInquiryBusiness] = useState('');
  const [inquiryType, setInquiryType] = useState('');
  const [inquiryTeamSize, setInquiryTeamSize] = useState('');
  const [inquiryBudget, setInquiryBudget] = useState('');
  const [inquiryContactMethod, setInquiryContactMethod] = useState('');

  const resetForm = () => {
    setFormStep(1);
    setEmailError('');
    setInquiryEmail('');
    setInquiryBusiness('');
    setInquiryType('');
    setInquiryTeamSize('');
    setInquiryBudget('');
    setInquiryContactMethod('');
  };

  const handleCloseModal = () => {
    setIsProjectModalOpen(false);
    setIsSubmittedSuccess(false);
    resetForm();
  };

  const isNextDisabled = () => {
    if (formStep === 1) return !inquiryBusiness;
    if (formStep === 2) return !inquiryType;
    if (formStep === 3) return !inquiryTeamSize;
    if (formStep === 4) return !inquiryBudget;
    if (formStep === 5) return !inquiryContactMethod;
    return false;
  };

  const handleNextStep = () => {
    if (!isNextDisabled()) setFormStep(prev => Math.min(prev + 1, 6));
  };

  const handlePrevStep = () => {
    setFormStep(prev => Math.max(prev - 1, 1));
  };

  const selectOptionAndAdvance = (setter: (val: string) => void, val: string) => {
    setter(val);
    setTimeout(() => setFormStep(prev => Math.min(prev + 1, 6)), 220);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inquiryEmail) { setEmailError('Please enter your email address.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiryEmail)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');

    const newId = 'INQ-' + Date.now().toString().slice(-5);
    const newInquiry = {
      id: newId,
      email: inquiryEmail,
      business: inquiryBusiness,
      type: inquiryType,
      teamSize: inquiryTeamSize,
      budget: inquiryBudget,
      contact: inquiryContactMethod,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      status: 'Reviewing Brief',
    };

    await inquiryService.insertInquiry(newInquiry);
    setIsSubmittedSuccess(true);

    inquiryService.sendConfirmationEmail({
      email: inquiryEmail,
      projectType: inquiryType,
      business: inquiryBusiness,
      inquiryId: newId,
    });

    resetForm();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formStep < 6) {
      handleNextStep();
    } else {
      handleInquirySubmit(e);
    }
  };

  return {
    // modal state
    isProjectModalOpen,
    setIsProjectModalOpen,
    isSubmittedSuccess,
    setIsSubmittedSuccess,
    // form state
    formStep,
    emailError,
    inquiryEmail,
    setInquiryEmail,
    setEmailError,
    inquiryBusiness,
    setInquiryBusiness,
    inquiryType,
    setInquiryType,
    inquiryTeamSize,
    setInquiryTeamSize,
    inquiryBudget,
    setInquiryBudget,
    inquiryContactMethod,
    setInquiryContactMethod,
    // handlers
    handleCloseModal,
    isNextDisabled,
    handleNextStep,
    handlePrevStep,
    selectOptionAndAdvance,
    handleFormSubmit,
  };
}
