import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BookingForm.css';

export default function BookingForm({
  variant = 'hero',
  labelledBy,
  formSource = 'Contact Form',
}) {
  const uid = useId();
  const navigate = useNavigate();
  const formLoadedAtRef = useRef(Date.now());

  const [values, setValues] = useState({
    name: '',
    phone: '',
    email: '',
    zip_code: '',
    message: '',
    website: '', // Honeypot field
    captchaAnswer: '',
  });
  const [captcha, setCaptcha] = useState({ token: '', image: '', loading: true, blocked: false });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const loadCaptcha = useCallback(async () => {
    setCaptcha((prev) => ({ ...prev, loading: true }));
    try {
      const res = await fetch('/api/captcha', { cache: 'no-store' });
      const data = await res.json();
      if (res.status === 403 && data?.code === 'GEO_BLOCKED') {
        setCaptcha({ token: '', image: '', loading: false, blocked: true });
        setStatusMessage(data.error || 'Submissions from your region are restricted.');
        return;
      }
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Could not load security code.');
      }
      setCaptcha({ token: data.token, image: data.image, loading: false, blocked: false });
    } catch {
      setCaptcha((prev) => ({ ...prev, loading: false }));
    }
  }, []);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
    loadCaptcha();
  }, [loadCaptcha]);

  const validateField = (name, value) => {
    if (name === 'phone' && !value.trim()) {
      return 'This field is required.';
    }
    if (name === 'message' && !value.trim()) {
      return 'This field is required.';
    }
    if (name === 'captchaAnswer' && !value.trim()) {
      return 'Please enter the security code.';
    }
    if (name === 'email' && value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
      return 'Please enter a valid email address.';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const nextErr = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const err = validateField(name, value);
    if (err || errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (captcha.blocked) return;

    const nextErrors = {
      phone: validateField('phone', values.phone),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
      captchaAnswer: validateField('captchaAnswer', values.captchaAnswer),
    };
    const cleanedErrors = Object.fromEntries(
      Object.entries(nextErrors).filter(([, msg]) => Boolean(msg))
    );

    if (Object.keys(cleanedErrors).length > 0) {
      setErrors(cleanedErrors);
      const firstKey = Object.keys(cleanedErrors)[0];
      const firstEl = document.getElementById(`${uid}-${firstKey}`);
      firstEl?.focus();
      return;
    }

    setSubmitting(true);
    setStatusMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name,
          phone: values.phone,
          email: values.email,
          zip_code: values.zip_code,
          message: values.message,
          website: values.website,
          formLoadedAt: formLoadedAtRef.current,
          captchaToken: captcha.token,
          captchaAnswer: values.captchaAnswer,
          formSource,
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data?.ok) {
        if (data?.field === 'captcha') {
          setErrors((prev) => ({
            ...prev,
            captchaAnswer: data.error || 'Incorrect security code. Please try again.',
          }));
          setValues((prev) => ({ ...prev, captchaAnswer: '' }));
          await loadCaptcha();
          document.getElementById(`${uid}-captchaAnswer`)?.focus();
        } else if (data?.field && ['phone', 'email', 'message'].includes(data.field)) {
          setErrors((prev) => ({ ...prev, [data.field]: data.error }));
          document.getElementById(`${uid}-${data.field}`)?.focus();
        } else {
          setStatusMessage(
            data?.error || 'Your submission failed because of an error. Please call (267) 978-0263.'
          );
          if (response.status !== 403) {
            await loadCaptcha();
          }
        }
        setSubmitting(false);
        return;
      }

      navigate('/thank-you');
    } catch {
      setStatusMessage(
        'Could not reach the server. Please try again or call (267) 978-0263 directly.'
      );
      setSubmitting(false);
    }
  };

  return (
    <form
      className={`booking-form booking-form--${variant}`}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={labelledBy}
    >
      {/* Hidden anti-bot honeypot field */}
      <div className="booking-form__hp" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className="booking-form__group">
        <label htmlFor={`${uid}-name`} className="booking-form__label">
          Name
        </label>
        <input
          id={`${uid}-name`}
          name="name"
          type="text"
          className="booking-form__input"
          placeholder="Name"
          autoComplete="name"
          enterKeyHint="next"
          value={values.name}
          onChange={handleChange}
        />
      </div>

      <div className="booking-form__group booking-form__group--half">
        <label htmlFor={`${uid}-phone`} className="booking-form__label">
          Phone <span aria-hidden="true">*</span>
        </label>
        <input
          id={`${uid}-phone`}
          name="phone"
          type="tel"
          className="booking-form__input"
          placeholder="Phone"
          autoComplete="tel"
          inputMode="tel"
          enterKeyHint="next"
          required
          aria-invalid={errors.phone ? 'true' : undefined}
          aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
          value={values.phone}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.phone && (
          <span id={`${uid}-phone-err`} className="booking-form__error" role="alert">
            {errors.phone}
          </span>
        )}
      </div>

      <div className="booking-form__group booking-form__group--half">
        <label htmlFor={`${uid}-email`} className="booking-form__label">
          Email
        </label>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          className="booking-form__input"
          placeholder="Email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? `${uid}-email-err` : undefined}
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.email && (
          <span id={`${uid}-email-err`} className="booking-form__error" role="alert">
            {errors.email}
          </span>
        )}
      </div>

      <div className="booking-form__group">
        <label htmlFor={`${uid}-zip`} className="booking-form__label">
          ZipCode
        </label>
        <input
          id={`${uid}-zip`}
          name="zip_code"
          type="text"
          className="booking-form__input"
          placeholder="Zip Code"
          autoComplete="postal-code"
          inputMode="numeric"
          enterKeyHint="next"
          value={values.zip_code}
          onChange={handleChange}
        />
      </div>

      <div className="booking-form__group">
        <label htmlFor={`${uid}-message`} className="booking-form__label">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={3}
          className="booking-form__textarea"
          placeholder="Message"
          required
          aria-invalid={errors.message ? 'true' : undefined}
          aria-describedby={errors.message ? `${uid}-message-err` : undefined}
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.message && (
          <span id={`${uid}-message-err`} className="booking-form__error" role="alert">
            {errors.message}
          </span>
        )}
      </div>

      {/* Server-Signed SVG CAPTCHA */}
      {!captcha.blocked && (
        <div className="booking-form__group">
          <label htmlFor={`${uid}-captchaAnswer`} className="booking-form__label">
            Security Code <span aria-hidden="true">*</span>
          </label>
          <div className="booking-form__captcha-row">
            <div className="booking-form__captcha-media">
              {captcha.image ? (
                <img
                  src={captcha.image}
                  alt="Security verification code"
                  className="booking-form__captcha-img"
                  width="186"
                  height="56"
                />
              ) : (
                <div className="booking-form__captcha-placeholder">
                  {captcha.loading ? 'Loading...' : 'Unavailable'}
                </div>
              )}
              <button
                type="button"
                className="booking-form__captcha-refresh"
                onClick={loadCaptcha}
                disabled={captcha.loading}
                aria-label="Refresh security code"
                title="Refresh security code"
              >
                ↻
              </button>
            </div>

            <input
              id={`${uid}-captchaAnswer`}
              name="captchaAnswer"
              type="text"
              className="booking-form__input booking-form__captcha-input"
              placeholder="Enter code"
              autoComplete="off"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              maxLength={8}
              enterKeyHint="send"
              required
              aria-invalid={errors.captchaAnswer ? 'true' : undefined}
              aria-describedby={errors.captchaAnswer ? `${uid}-captcha-err` : undefined}
              value={values.captchaAnswer}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>
          {errors.captchaAnswer && (
            <span id={`${uid}-captcha-err`} className="booking-form__error" role="alert">
              {errors.captchaAnswer}
            </span>
          )}
        </div>
      )}

      <div className="booking-form__submit-wrap">
        <button
          type="submit"
          className="booking-form__submit"
          disabled={submitting || captcha.blocked}
        >
          {submitting ? 'Sending...' : 'Get a free quote'}
        </button>
      </div>

      {statusMessage && (
        <p className="booking-form__status" role="status" aria-live="polite">
          {statusMessage}
        </p>
      )}
    </form>
  );
}
