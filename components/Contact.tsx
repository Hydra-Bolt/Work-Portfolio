'use client';

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Typography } from "@/components/ui/Typography";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Label } from "@/components/ui/Label";
import { PERSONAL_INFO } from "@/lib/constants";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Map Google Forms entry names to our state field names
    const fieldNameMap: { [key: string]: keyof FormData } = {
      'entry.1545232684': 'name',
      'entry.2005706208': 'email', 
      'entry.1913996075': 'subject',
      'entry.618664753': 'message'
    };
    
    const fieldName = fieldNameMap[name] || name as keyof FormData;
    
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));

    // Clear error when user starts typing
    if (errors[fieldName]) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: undefined
      }));
    }
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!validateForm()) return;

  setIsSubmitting(true);

  try {
    const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdxYcYUzBSEu6cAm96JQglYNmTkyKqWla7w0sSYyi-OIDee1Q/formResponse';

    const formDataEncoded = new URLSearchParams({
      'entry.1545232684': formData.name.trim(),
      'entry.2005706208': formData.email.trim(),
      'entry.1913996075': formData.subject.trim(),
      'entry.618664753': formData.message.trim(),
      'fvv': '1',
      'partialResponse': '[null,null,"-2954658866023799946"]',
      'pageHistory': '0',
      'fbzx': '-2954658866023799946',
      'submissionTimestamp': `${Date.now()}`
    });

    await fetch(googleFormUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formDataEncoded.toString(),
    });

    setIsSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  } catch (error) {
    console.error('Error submitting form:', error);
    const mailtoLink = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
  } finally {
    setIsSubmitting(false);
  }
};


  if (isSubmitted) {
    return (
      <Section id="contact" spacing="md">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center animate-pulse">
              <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
          </div>
          <Typography variant="h2" className="mb-4 text-green-600 dark:text-green-400">
            Message Sent Successfully!
          </Typography>
          <Card variant="elevated" className="p-8 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/60 dark:to-green-800/80 border border-green-200 dark:border-green-700">
            <Typography variant="body" color="secondary" className="mb-6 leading-relaxed text-gray-700 dark:text-gray-200">
              Thank you for reaching out! Your message has been received and I&apos;ll get back to you 
              as soon as possible, typically within 24 hours. I&apos;m excited to learn more about your project!
            </Typography>
            <Button 
              onClick={() => setIsSubmitted(false)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Send Another Message
            </Button>
          </Card>
        </div>
      </Section>
    );
  }

  return (
    <Section id="contact" spacing="md">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Typography variant="h2" className="mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Get In Touch
          </Typography>
          <Typography variant="body" color="secondary" className="max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or want to discuss opportunities? 
            I&apos;d love to hear from you. Let&apos;s create something amazing together.
          </Typography>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card variant="elevated" className="p-6">
              <Typography variant="h5" className="mb-6">
                Let&apos;s Connect
              </Typography>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3 group cursor-pointer hover:bg-muted/30 p-3 rounded-lg transition-colors duration-200">
                  <div className="w-8 h-8 flex-shrink-0 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200">
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-primary font-medium text-sm mb-1">Email</span>
                    <a 
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-muted-foreground text-sm hover:text-primary transition-colors duration-200"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 group cursor-default p-3 rounded-lg transition-colors duration-200 hover:bg-muted/30">
                  <div className="w-8 h-8 flex-shrink-0 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200">
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-primary font-medium text-sm mb-1">Location</span>
                    <span className="text-muted-foreground text-sm">{PERSONAL_INFO.location}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 group cursor-default p-3 rounded-lg transition-colors duration-200 hover:bg-muted/30">
                  <div className="w-8 h-8 flex-shrink-0 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200">
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-primary font-medium text-sm mb-1">Specialization</span>
                    <span className="text-muted-foreground text-sm">{PERSONAL_INFO.title}</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card variant="elevated" className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1L9 7V9C9 11.2 10.8 13 13 13S17 11.2 17 9Z"/>
                  </svg>
                </div>
                <Typography variant="h6" className="text-primary">
                  Quick Response
                </Typography>
              </div>
              <Typography variant="body" color="secondary" className="leading-relaxed">
                I typically respond to messages within 24 hours. For urgent inquiries, 
                feel free to reach out directly via email. I&apos;m always excited to discuss 
                new opportunities and interesting projects!
              </Typography>
            </Card>
          </div>

          {/* Contact Form */}
          <Card variant="elevated" className="p-8 bg-gradient-to-br from-background to-muted/20">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4L8 12l2.5 3L14 11l6 7z"/>
                </svg>
              </div>
              <Typography variant="h5">
                Send a Message
              </Typography>
            </div>

            <form 
              action="https://docs.google.com/forms/d/e/1FAIpQLSdxYcYUzBSEu6cAm96JQglYNmTkyKqWla7w0sSYyi-OIDee1Q/formResponse"
              method="POST"
              target="hidden_iframe"
              onSubmit={handleSubmit} 
              className="space-y-6"
            >
              {/* Hidden default/token fields */}
              <input type="hidden" name="entry.1545232684" value="" />
              <input type="hidden" name="entry.2005706208" value="" />
              <input type="hidden" name="entry.1913996075" value="" />
              <input type="hidden" name="entry.618664753" value="" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground font-medium">
                    Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="entry.1545232684"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`transition-all duration-200 ${errors.name ? "border-destructive focus:border-destructive" : "focus:border-primary"}`}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <Typography variant="small" className="text-destructive flex items-center space-x-1" id="name-error">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                      <span>{errors.name}</span>
                    </Typography>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-medium">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="entry.2005706208"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className={`transition-all duration-200 ${errors.email ? "border-destructive focus:border-destructive" : "focus:border-primary"}`}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <Typography variant="small" className="text-destructive flex items-center space-x-1" id="email-error">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                      <span>{errors.email}</span>
                    </Typography>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-foreground font-medium">
                  Subject <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="subject"
                  name="entry.1913996075"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What&apos;s this about?"
                  className={`transition-all duration-200 ${errors.subject ? "border-destructive focus:border-destructive" : "focus:border-primary"}`}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                />
                {errors.subject && (
                  <Typography variant="small" className="text-destructive flex items-center space-x-1" id="subject-error">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                    <span>{errors.subject}</span>
                  </Typography>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-foreground font-medium">
                  Message <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="message"
                  name="entry.618664753"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, ideas, or just say hello..."
                  rows={6}
                  className={`transition-all duration-200 resize-none ${errors.message ? "border-destructive focus:border-destructive" : "focus:border-primary"}`}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                <div className="flex justify-between items-center">
                  {errors.message ? (
                    <Typography variant="small" className="text-destructive flex items-center space-x-1" id="message-error">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                      <span>{errors.message}</span>
                    </Typography>
                  ) : (
                    <div />
                  )}
                  <Typography variant="small" color="secondary" className={`${formData.message.length < 10 ? 'text-muted-foreground' : formData.message.length > 500 ? 'text-warning' : 'text-primary'}`}>
                    {formData.message.length}/1000
                  </Typography>
                </div>
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02] group"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending Message...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <span>Send Message</span>
                    <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                    </svg>
                  </div>
                )}
              </Button>
            </form>
            
            {/* Hidden iframe for silent form submission */}
            <iframe name="hidden_iframe" style={{ display: 'none' }}></iframe>
          </Card>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
