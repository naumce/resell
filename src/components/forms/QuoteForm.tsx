'use client';

import { useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { categories } from '@/data/categories';
import { pick } from '@/lib/content';
import type { Locale } from '@/i18n/routing';
import { Cta } from '@/components/ui/Cta';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/cn';

const fieldBase =
  'w-full rounded-lg border border-ink/15 bg-paper px-4 py-3 text-ink placeholder:text-concrete/70 transition-colors focus:border-ink/40 focus:outline-none';
const labelBase = 'mb-2 block font-mono text-[0.65rem] uppercase tracking-macro text-concrete';

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function QuoteForm() {
  const t = useTranslations('form');
  const locale = useLocale() as Locale;
  const params = useSearchParams();

  const prefillProduct = params.get('product') ?? '';
  const prefillConfig = params.get('config') ?? '';

  const [values, setValues] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    productType: prefillProduct,
    use: '',
    dimensions: '',
    location: '',
    message: prefillConfig ? `${prefillConfig}\n\n` : '',
    contactMethod: 'phone',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  // Immutable update — always returns a new object.
  function update(field: keyof typeof values, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = t('required');
    if (!values.email.trim()) next.email = t('required');
    else if (!isEmail(values.email)) next.email = t('invalidEmail');
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length === 0) {
      // Demo only: no network request is made.
      setSubmitted(true);
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: ease.entrance }}
            className="rounded-2xl border border-ink/10 bg-bone p-10 text-center"
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full accent-bg text-paper">
              ✓
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold text-ink">{t('successTitle')}</h3>
            <p className="mx-auto mt-3 max-w-md text-steel">{t('successBody')}</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="q-name" className={labelBase}>
                  {t('name')} *
                </label>
                <input
                  id="q-name"
                  value={values.name}
                  onChange={(e) => update('name', e.target.value)}
                  className={cn(fieldBase, errors.name && 'border-red-500/60')}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="q-company" className={labelBase}>
                  {t('company')}
                </label>
                <input
                  id="q-company"
                  value={values.company}
                  onChange={(e) => update('company', e.target.value)}
                  className={fieldBase}
                />
              </div>
              <div>
                <label htmlFor="q-phone" className={labelBase}>
                  {t('phone')}
                </label>
                <input
                  id="q-phone"
                  type="tel"
                  value={values.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className={fieldBase}
                />
              </div>
              <div>
                <label htmlFor="q-email" className={labelBase}>
                  {t('email')} *
                </label>
                <input
                  id="q-email"
                  type="email"
                  value={values.email}
                  onChange={(e) => update('email', e.target.value)}
                  className={cn(fieldBase, errors.email && 'border-red-500/60')}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="q-product" className={labelBase}>
                  {t('productType')}
                </label>
                <select
                  id="q-product"
                  value={values.productType}
                  onChange={(e) => update('productType', e.target.value)}
                  className={fieldBase}
                >
                  <option value="">{t('productTypePlaceholder')}</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {pick(c.name, locale)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="q-use" className={labelBase}>
                  {t('use')}
                </label>
                <input
                  id="q-use"
                  value={values.use}
                  onChange={(e) => update('use', e.target.value)}
                  placeholder={t('usePlaceholder')}
                  className={fieldBase}
                />
              </div>
              <div>
                <label htmlFor="q-dim" className={labelBase}>
                  {t('dimensions')}
                </label>
                <input
                  id="q-dim"
                  value={values.dimensions}
                  onChange={(e) => update('dimensions', e.target.value)}
                  className={fieldBase}
                />
              </div>
              <div>
                <label htmlFor="q-loc" className={labelBase}>
                  {t('location')}
                </label>
                <input
                  id="q-loc"
                  value={values.location}
                  onChange={(e) => update('location', e.target.value)}
                  className={fieldBase}
                />
              </div>
            </div>

            <div>
              <label htmlFor="q-msg" className={labelBase}>
                {t('message')}
              </label>
              <textarea
                id="q-msg"
                rows={4}
                value={values.message}
                onChange={(e) => update('message', e.target.value)}
                placeholder={t('messagePlaceholder')}
                className={cn(fieldBase, 'resize-none')}
              />
            </div>

            <fieldset>
              <legend className={labelBase}>{t('contactMethod')}</legend>
              <div className="flex gap-3">
                {(['phone', 'email'] as const).map((method) => (
                  <label
                    key={method}
                    className={cn(
                      'cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors',
                      values.contactMethod === method
                        ? 'border-transparent accent-bg text-paper'
                        : 'border-ink/15 text-steel hover:border-ink/40',
                    )}
                  >
                    <input
                      type="radio"
                      name="contactMethod"
                      value={method}
                      checked={values.contactMethod === method}
                      onChange={(e) => update('contactMethod', e.target.value)}
                      className="sr-only"
                    />
                    {method === 'phone' ? t('contactMethodPhone') : t('contactMethodEmail')}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <Cta type="submit" variant="primary" magnetic={false}>
                {t('submit')}
              </Cta>
              <p className="max-w-xs text-xs leading-relaxed text-concrete">{t('disclaimer')}</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
