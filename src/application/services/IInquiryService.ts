export interface EmailParams {
  email: string;
  projectType: string;
  business: string;
  inquiryId: string;
}

/**
 * Contract for the inquiry/pipeline data service.
 * Both the Supabase implementation and any future mock must satisfy this interface.
 * App.tsx depends on this abstraction, not on the concrete dbService object.
 */
export interface IInquiryService {
  getInquiries(isAdmin?: boolean): Promise<any[]>;
  insertInquiry(inquiry: any): Promise<boolean>;
  updateStatus(id: string, status: string): Promise<boolean>;
  deleteInquiry(id: string): Promise<boolean>;
  sendConfirmationEmail(params: EmailParams): Promise<boolean>;
}
