'use server';

import { contactFormSchema, leadGenFormSchema } from '@/lib/schemas';
import { z } from 'zod';

export type ContactFormState = {
  message: string;
  isSuccess: boolean;
  isError: boolean;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
};

export type Lead = z.infer<typeof leadGenFormSchema>;

export type LeadGenFormState = {
  message: string;
  isSuccess: boolean;
  isError: boolean;
  errors?: {
    name?: string[];
    email?: string[];
    phone?: string[];
  };
};

// In a real application, this would be a database.
// This is a temporary in-memory store for demonstration.
const leads: Lead[] = [];

export async function getLeads(): Promise<Lead[]> {
    return Promise.resolve(leads);
}


export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Please correct the errors below.',
      isSuccess: false,
      isError: true,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const { name, email, message } = validatedFields.data;

  try {
    // In a real application, you would integrate with an email service
    // or save the data to a database here.
    console.log('--- New Contact Form Submission ---');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);
    console.log('-----------------------------------');
    
    // Add to leads array for admin panel
    leads.push({ name, email, phone: 'From Contact Form' });

    return {
      message: 'Thank you! Your message has been sent successfully.',
      isSuccess: true,
      isError: false,
    };
  } catch (e) {
    console.error(e);
    return {
      message: 'An unexpected error occurred. Please try again later.',
      isSuccess: false,
      isError: true,
    };
  }
}

export async function submitLeadGenForm(
  prevState: LeadGenFormState,
  formData: FormData
): Promise<LeadGenFormState> {
  const validatedFields = leadGenFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Please correct the errors below.',
      isSuccess: false,
      isError: true,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, phone } = validatedFields.data;

  try {
    const leadData: Lead = { name, email, phone };
    // In a real application, you would save this lead to a database
    // or send it to a CRM.
    console.log('--- New Lead Generated from Analyzer ---');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Phone:', phone);
    console.log('----------------------------------------');

    // Storing lead in-memory for this demo
    leads.push(leadData);

    return {
      message: 'Thank you! ',
      isSuccess: true,
      isError: false,
    };
  } catch (e) {
    console.error(e);
    return {
      message: 'An unexpected error occurred. Please try again later.',
      isSuccess: false,
      isError: true,
    };
  }
}
