import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from 'lucide-react';
import { services } from '../data/services';
import { siteConfig } from '../data/siteConfig';

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  description: string;
  communicationMethod: string;
  honeypot: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface SubmitState {
  status: 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';
  message: string;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm({ initialService = '' }: { initialService?: string }) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: initialService,
    budget: '',
    description: '',
    communicationMethod: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: 'idle',
    message: '',
  });

  useEffect(() => {
    if (initialService) {
      setValues((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!emailRegex.test(data.email.trim())) {
      next.email = 'Please enter a valid email address (for example, name@domain.com).';
    }
    if (!data.service) {
      next.service = 'Please select the service you are enquiring about.';
    }
    if (!data.description.trim()) {
      next.description = 'Please share a brief description of your project or idea.';
    } else if (data.description.trim().length < 20) {
      next.description = 'Please include at least 20 characters so we understand your requirements.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitState.status === 'submitting') return;

    // Honeypot spam protection: silently ignore bot submissions.
    if (values.honeypot.trim() !== '') {
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        status: 'error',
        message: 'Please review the highlighted fields before sending your enquiry.',
      });
      return;
    }

    setErrors({});

    // Never display a fake success message if no backend endpoint is configured.
    if (!siteConfig.contact.endpoint) {
      setSubmitState({
        status: 'unconfigured',
        message:
          'Your enquiry passed validation, but backend delivery is not connected yet in Version 1. Set the VITE_CONTACT_ENDPOINT environment variable to send submissions to your API or email service.',
      });
      return;
    }

    setSubmitState({ status: 'submitting', message: '' });

    try {
      const response = await fetch(siteConfig.contact.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim() || undefined,
          company: values.company.trim() || undefined,
          service: values.service,
          budget: values.budget || undefined,
          description: values.description.trim(),
          communicationMethod: values.communicationMethod || undefined,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setSubmitState({
        status: 'success',
        message:
          'Your enquiry has been sent. We will review your project details and follow up soon.',
      });
      setValues({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        budget: '',
        description: '',
        communicationMethod: '',
        honeypot: '',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'We could not send your enquiry right now due to a network or server error. Please try again later or email us directly once the address is finalized.',
      });
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {/* Hidden honeypot field for spam mitigation */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="website-field">Leave this field empty</label>
        <input
          id="website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.honeypot}
          onChange={(e) => handleChange('honeypot', e.target.value)}
        />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="fullName" className="form-label">
            Full Name <span className="required-mark">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            className={`form-input ${errors.fullName ? 'is-invalid' : ''}`}
            placeholder="Your full name"
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            required
          />
          {errors.fullName && (
            <span id="fullName-error" className="field-error" role="alert">
              {errors.fullName}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email" className="form-label">
            Email Address <span className="required-mark">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-input ${errors.email ? 'is-invalid' : ''}`}
            placeholder="you@company.com"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            required
          />
          {errors.email && (
            <span id="email-error" className="field-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="phone" className="form-label">
            Phone Number <span className="optional-mark">(Optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="form-input"
            placeholder="Include country code if preferred"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="company" className="form-label">
            Business / Company Name <span className="optional-mark">(Optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="form-input"
            placeholder="Your company or project name"
            value={values.company}
            onChange={(e) => handleChange('company', e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="service" className="form-label">
            Service Required <span className="required-mark">*</span>
          </label>
          <select
            id="service"
            name="service"
            className={`form-input form-select ${errors.service ? 'is-invalid' : ''}`}
            value={values.service}
            onChange={(e) => handleChange('service', e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'service-error' : undefined}
            required
          >
            <option value="">Select a service category</option>
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Multiple / Custom Combination">Multiple / Custom Combination</option>
          </select>
          {errors.service && (
            <span id="service-error" className="field-error" role="alert">
              {errors.service}
            </span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="budget" className="form-label">
            Estimated Budget <span className="optional-mark">(Optional)</span>
          </label>
          <select
            id="budget"
            name="budget"
            className="form-input form-select"
            value={values.budget}
            onChange={(e) => handleChange('budget', e.target.value)}
          >
            <option value="">Prefer not to say yet</option>
            {siteConfig.contact.budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="communicationMethod" className="form-label">
          Preferred Communication Method <span className="optional-mark">(Optional)</span>
        </label>
        <select
          id="communicationMethod"
          name="communicationMethod"
          className="form-input form-select"
          value={values.communicationMethod}
          onChange={(e) => handleChange('communicationMethod', e.target.value)}
        >
          <option value="">No preference</option>
          {siteConfig.contact.communicationMethods.map((method) => (
            <option key={method} value={method}>
              {method}
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="description" className="form-label">
          Project Description <span className="required-mark">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          className={`form-input form-textarea ${errors.description ? 'is-invalid' : ''}`}
          placeholder="Tell us about your idea, goals, timeline expectations, or any helpful links..."
          value={values.description}
          onChange={(e) => handleChange('description', e.target.value)}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'description-error' : undefined}
          required
        />
        {errors.description && (
          <span id="description-error" className="field-error" role="alert">
            {errors.description}
          </span>
        )}
      </div>

      {submitState.status !== 'idle' && submitState.message && (
        <div
          className={`form-status form-status-${submitState.status}`}
          role={submitState.status === 'error' ? 'alert' : 'status'}
        >
          {submitState.status === 'success' && <CheckCircle2 size={20} aria-hidden="true" />}
          {submitState.status === 'error' && <AlertCircle size={20} aria-hidden="true" />}
          {submitState.status === 'unconfigured' && <Info size={20} aria-hidden="true" />}
          <p>{submitState.message}</p>
        </div>
      )}

      <div className="form-actions">
        <button
          type="submit"
          className="btn btn-indigo btn-lg"
          disabled={submitState.status === 'submitting'}
        >
          {submitState.status === 'submitting' ? (
            <>
              <Loader2 size={18} className="spin" aria-hidden="true" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Send Enquiry</span>
              <Send size={17} aria-hidden="true" />
            </>
          )}
        </button>
        <p className="form-hint">
          Fields marked with <span className="required-mark">*</span> are required. Spam protection
          enabled.
        </p>
      </div>
    </form>
  );
}
