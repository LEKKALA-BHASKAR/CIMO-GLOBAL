import { useRef, useState } from 'react'
import { CheckCircle2, AlertCircle, Info } from 'lucide-react'
import { Link } from 'react-router'
import { company } from '../../data/site.js'
import SmartLink from '../ui/SmartLink.jsx'

// Consent wording used on Oxford's HubSpot forms (oxfordcorp.com/contact/).
const CONSENT =
  'I would like to receive Oxford news, valuable insights into industry trends, project best practices, and overall solutions to support me in my role.'

// "How can we help you?" options on oxfordcorp.com/contact/
export const INQUIRY_TYPES = ['Discuss a Business Need', 'Join Our Talent Network', 'General Enquiry', 'Internal Careers']

// "What area of expertise best aligns with your experience?" options on oxfordcorp.com/contact-i-am-talent/
const EXPERTISE = ['Technologies', 'Life Sciences', 'Consumer & Industrial', 'Healthcare', 'Health Information', 'Energy', 'Business Services', 'Government', 'Public Sector']

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\-.\s\d]{7,}$/

const rules = {
  firstname: { label: 'First name', required: true },
  lastname: { label: 'Last name', required: true },
  email: { label: 'Email', required: true, test: (v) => EMAIL.test(v) || 'Enter a valid email address, like name@company.com' },
  phone: { label: 'Phone number', test: (v) => !v || PHONE.test(v) || 'Enter a valid phone number' },
  company: { label: 'Company', required: true },
  jobtitle: { label: 'Job title' },
  country: { label: 'Location/Country', required: true },
  expertise: { label: 'Area of expertise', required: true },
  resume: { label: 'Resume', required: true, test: (_, f) => !f || /\.(pdf|docx?|rtf|txt)$/i.test(f.name) || 'Upload a PDF, Word, RTF or text file' },
  linkedin: { label: 'LinkedIn URL', required: true, test: (v) => /^https?:\/\/([a-z]+\.)?linkedin\.com\/.+/i.test(v) || 'Enter your full LinkedIn profile URL, starting with https://' },
  message: { label: 'Message', required: true, test: (v) => v.trim().length >= 10 || 'Tell us a little more (at least 10 characters)' },
  inquiry: { label: 'How can we help you?', required: true },
}

function validate(form, names) {
  const errors = {}
  for (const n of names) {
    const r = rules[n]
    const el = form.elements[n]
    if (!el || !r) continue
    const file = el.type === 'file' ? el.files?.[0] : null
    const v = el.type === 'file' ? (file ? file.name : '') : String(el.value || '').trim()
    if (r.required && !v) errors[n] = `${r.label} is required`
    else if (v && r.test) {
      const res = r.test(v, file)
      if (res !== true) errors[n] = res
    }
  }
  return errors
}

export function Field({ name, label, type = 'text', required, error, hint, children, autoComplete, ...rest }) {
  const id = `f-${name}`
  const hintId = hint ? `${id}-hint` : undefined
  const errId = error ? `${id}-err` : undefined
  const describedBy = [hintId, errId].filter(Boolean).join(' ') || undefined
  const common = { id, name, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy, required, autoComplete, ...rest }
  return (
    <div className={`field${error ? ' has-error' : ''}`} data-field={name}>
      <label htmlFor={id}>
        {label}
        {required ? <span className="req" aria-hidden="true"> *</span> : <span className="optional"> (optional)</span>}
      </label>
      {hint && <p className="field__hint" id={hintId}>{hint}</p>}
      {type === 'select' ? (
        <select {...common} defaultValue={rest.defaultValue ?? ''}>{children}</select>
      ) : type === 'textarea' ? (
        <textarea rows={5} {...common} />
      ) : (
        <input type={type} {...common} />
      )}
      {error && (
        <p className="field__error" id={errId}>
          <AlertCircle aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  )
}

function useDemoForm(fieldsFor) {
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const summaryRef = useRef(null)
  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const errs = validate(form, fieldsFor(form))
    setErrors(errs)
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    const data = Object.fromEntries(new FormData(form))
    setSent({ name: data.firstname })
  }
  const onBlur = (e) => {
    const n = e.target.name
    if (!errors[n] || !rules[n]) return
    const errs = validate(e.currentTarget, [n])
    setErrors((cur) => {
      const next = { ...cur }
      if (errs[n]) next[n] = errs[n]
      else delete next[n]
      return next
    })
  }
  return { errors, sent, setSent, onSubmit, onBlur, summaryRef }
}

function ErrorSummary({ errors, summaryRef }) {
  const entries = Object.entries(errors)
  if (!entries.length) return null
  return (
    <div className="error-summary" role="alert" tabIndex={-1} ref={summaryRef}>
      <p className="error-summary__title">Please fix {entries.length === 1 ? 'this field' : `these ${entries.length} fields`}:</p>
      <ul>
        {entries.map(([n, msg]) => (
          <li key={n}>
            <a href={`#f-${n}`} onClick={(e) => { e.preventDefault(); document.getElementById(`f-${n}`)?.focus() }}>{msg}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function DemoNotice() {
  return (
    <p className="demo-notice">
      <Info aria-hidden="true" />
      <span>
        This static site validates your entries in the browser but does <strong>not</strong> transmit or store them. To reach Oxford now, call{' '}
        <a href={company.phoneHref}>{company.phone}</a>.
      </span>
    </p>
  )
}

function Success({ name, onReset, children }) {
  return (
    <div className="form-success" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
      <CheckCircle2 aria-hidden="true" />
      <h3>Thanks{name ? `, ${name}` : ''} — your details are valid.</h3>
      <p>
        This is a demonstration form on a static site, so nothing was sent to Oxford. In production, connect this form to Oxford’s
        form service (Oxford currently uses HubSpot) to deliver submissions. Meanwhile you can reach the team at{' '}
        <a href={company.phoneHref}>{company.phone}</a>.
      </p>
      {children}
      <button type="button" className="btn btn--outline btn--sm" onClick={onReset}>Start over</button>
    </div>
  )
}

function Consent() {
  return (
    <div className="field field--check">
      <input type="checkbox" id="consent" name="consent" />
      <label htmlFor="consent">{CONSENT}</label>
    </div>
  )
}

function TalentFields({ errors }) {
  return (
    <>
      <Field name="country" label="Location/Country" required error={errors.country} autoComplete="country-name" />
      <Field name="expertise" label="What area of expertise best aligns with your experience?" type="select" required error={errors.expertise}>
        <option value="">Please select</option>
        {EXPERTISE.map((x) => <option key={x}>{x}</option>)}
      </Field>
      <Field name="resume" label="Upload your resume" type="file" required error={errors.resume} accept=".pdf,.doc,.docx,.rtf,.txt" hint="PDF, Word, RTF or text file." />
      <Field name="linkedin" label="LinkedIn URL" type="url" required error={errors.linkedin} placeholder="https://www.linkedin.com/in/your-profile" autoComplete="url" />
    </>
  )
}

/** Contact form with Oxford's inquiry types; fields adapt to the selected inquiry. */
export function InquiryForm({ defaultInquiry = '', title = 'Send us a message' }) {
  const [inquiry, setInquiry] = useState(defaultInquiry)
  const isTalent = inquiry === 'Join Our Talent Network'
  const isCareers = inquiry === 'Internal Careers'
  const fieldsFor = () => {
    const base = ['inquiry', 'firstname', 'lastname', 'email', 'phone']
    if (isTalent) return [...base, 'country', 'expertise', 'resume', 'linkedin']
    if (isCareers) return [...base, 'message']
    return [...base, 'company', 'jobtitle', 'message']
  }
  const { errors, sent, setSent, onSubmit, onBlur, summaryRef } = useDemoForm(fieldsFor)

  if (sent) return <Success name={sent.name} onReset={() => setSent(null)} />

  return (
    <form className="form" noValidate onSubmit={onSubmit} onBlur={onBlur} aria-labelledby="form-title">
      <h2 id="form-title" className="form__title">{title}</h2>
      <p className="form__required-note">Fields marked <span aria-hidden="true">*</span><span className="visually-hidden">with an asterisk</span> are required.</p>
      <ErrorSummary errors={errors} summaryRef={summaryRef} />
      <Field name="inquiry" label="How can we help you?" type="select" required error={errors.inquiry} defaultValue={defaultInquiry} onChange={(e) => setInquiry(e.target.value)}>
        <option value="">Please select</option>
        {INQUIRY_TYPES.map((t) => <option key={t}>{t}</option>)}
      </Field>
      {isCareers && (
        <p className="form__aside">
          Looking to join Oxford’s internal team? You can also browse{' '}
          <SmartLink to={company.internalJobsUrl}>open positions on Workday</SmartLink> or read about{' '}
          <Link to="/careers/careers/">internal careers</Link>.
        </p>
      )}
      <div className="form__grid">
        <Field name="firstname" label="First name" required error={errors.firstname} autoComplete="given-name" />
        <Field name="lastname" label="Last name" required error={errors.lastname} autoComplete="family-name" />
        <Field name="email" label={isTalent ? 'Email' : 'Business email'} type="email" required error={errors.email} autoComplete="email" />
        <Field name="phone" label="Phone number" type="tel" error={errors.phone} autoComplete="tel" />
        {!isTalent && !isCareers && (
          <>
            <Field name="company" label="Company" required error={errors.company} autoComplete="organization" />
            <Field name="jobtitle" label="Job title" error={errors.jobtitle} autoComplete="organization-title" />
          </>
        )}
      </div>
      {isTalent ? (
        <div className="form__grid"><TalentFields errors={errors} /></div>
      ) : (
        <Field name="message" label={isCareers ? 'Tell us about the role you’re interested in' : 'How can we help?'} type="textarea" required error={errors.message} />
      )}
      <Consent />
      <DemoNotice />
      <button type="submit" className="btn btn--dark">Submit</button>
    </form>
  )
}

/** Recruiter connection form — fields match oxfordcorp.com/contact-i-am-talent/. */
export function TalentForm() {
  const fieldsFor = () => ['firstname', 'lastname', 'email', 'phone', 'country', 'expertise', 'resume', 'linkedin']
  const { errors, sent, setSent, onSubmit, onBlur, summaryRef } = useDemoForm(fieldsFor)
  if (sent)
    return (
      <Success name={sent.name} onReset={() => setSent(null)}>
        <p><Link to="/all-jobs/">Search current job opportunities</Link> while you wait.</p>
      </Success>
    )
  return (
    <form className="form" noValidate onSubmit={onSubmit} onBlur={onBlur} aria-labelledby="form-title">
      <h2 id="form-title" className="form__title">Tell us about yourself</h2>
      <p className="form__required-note">Fields marked <span aria-hidden="true">*</span><span className="visually-hidden">with an asterisk</span> are required.</p>
      <ErrorSummary errors={errors} summaryRef={summaryRef} />
      <div className="form__grid">
        <Field name="firstname" label="First name" required error={errors.firstname} autoComplete="given-name" />
        <Field name="lastname" label="Last name" required error={errors.lastname} autoComplete="family-name" />
        <Field name="email" label="Email" type="email" required error={errors.email} autoComplete="email" />
        <Field name="phone" label="Phone number" type="tel" error={errors.phone} autoComplete="tel" />
        <TalentFields errors={errors} />
      </div>
      <Consent />
      <DemoNotice />
      <button type="submit" className="btn btn--dark">Submit</button>
    </form>
  )
}
