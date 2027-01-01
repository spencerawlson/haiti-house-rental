'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getDict } from '@/lib/dictionaries';
import { DEPARTMENTS, departmentName, communeName } from '@/lib/departments';
import { SHOW_ADVERTISE } from '@/lib/config';
import { createAccount } from '@/lib/account';
import TabBar from '@/components/TabBar';
import BackButton from '@/components/BackButton';
import Icon from '@/components/Icon';

// Account creation, in Spencer's order: identity first, then location.
// Step 0 (design screen 3): choose a role — tenant (own signup
// page) or landlord (continues here). Everything is free.
// Step 1: full name, username, password, phone, email.
// Step 2: location — phone GPS (reverse-geocoded) or manual pick.
export default function Signup(props) {
  const params = use(props.params);
  const t = getDict(params.locale);
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [role, setRole] = useState('landlord');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('ouest');
  const [commune, setCommune] = useState('');
  const [coords, setCoords] = useState(null);
  const [detected, setDetected] = useState('');
  const [locating, setLocating] = useState(false);
  const [destination, setDestination] = useState({ moncashNumber: '', natcashNumber: '' });
  const [error, setError] = useState('');
  // Compliance (Jan 2027): 14+ confirmation + terms acceptance are
  // required (server-enforced too); external-notification consent is
  // a separate, optional opt-in.
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [notifyConsent, setNotifyConsent] = useState(false);

  useEffect(() => {
    fetch('/api/settings').then((r) => r.json()).then(setDestination).catch(() => {});
    // Deep links that already chose a role (e.g. "Post a home")
    // skip the chooser. The advertiser deep link (?role=advertiser)
    // is ignored while SHOW_ADVERTISE is false — the service is not
    // offered (Nov 17, 2026, Spencer) — so the chooser stays up.
    const preRole = new URLSearchParams(window.location.search).get('role');
    if (preRole === 'landlord' || (preRole === 'advertiser' && SHOW_ADVERTISE)) { setRole(preRole); setStep(1); }
  }, []);

  function chooseRole() {
    if (role === 'tenant') router.push(`/${params.locale}/tenant-signup`);
    else setStep(1);
  }

  function next() {
    setError('');
    if (!name.trim() || !username.trim() || !password || !phone.trim() || !email.trim()) {
      setError(t.requiredField);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t.invalidEmail);
      return;
    }
    if (password.length < 8) {
      setError(t.passwordTooShort);
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setError(t.phoneInvalid);
      return;
    }
    if (!/^[a-zA-Z0-9._-]{3,}$/.test(username)) {
      setError(t.usernameInvalid);
      return;
    }
    if (!ageConfirmed) {
      setError(t.ageRequired);
      return;
    }
    if (!termsAccepted) {
      setError(t.termsRequired);
      return;
    }
    setStep(2);
  }

  function detect() {
    if (!('geolocation' in navigator)) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setCoords({ lat, lng });
        try {
          const res = await fetch(`/api/geocode/reverse?lat=${lat}&lng=${lng}`);
          const data = await res.json();
          if (data.commune) {
            setCommune(data.commune);
            setDetected(data.commune);
            const match = DEPARTMENTS.find((d) => d.id === (data.department || '').toLowerCase());
            if (match) setDepartment(match.id);
          }
        } catch {
          // manual fallback below
        }
        setLocating(false);
      },
      () => setLocating(false),
      { enableHighAccuracy: true, timeout: 15000 },
    );
  }

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (!commune.trim()) {
      setError(t.requiredField);
      return;
    }
    const result = await createAccount({
      name: name.trim(),
      username: username.trim(),
      password,
      phone: phone.trim(),
      email: email.trim(),
      location: { commune: commune.trim(), department, lat: coords?.lat ?? null, lng: coords?.lng ?? null },
      role,
      ageConfirmed,
      termsAccepted,
      notifyConsent,
    });
    if (result.error === 'taken') {
      setError(t.usernameTaken);
      return;
    }
    if (result.error === 'age_confirmation_required') {
      setError(t.ageRequired);
      setStep(1);
      return;
    }
    if (result.error === 'terms_acceptance_required') {
      setError(t.termsRequired);
      setStep(1);
      return;
    }
    if (result.error) {
      setError(t.requiredField);
      return;
    }
    // Free for everyone, forever: no payment step — every new
    // account goes straight to the created screen.
    setStep(4);
  }


  const communes = DEPARTMENTS.find((d) => d.id === department)?.communes || [];

  return (
    <>
      <main className="container">
        <BackButton locale={params.locale} />
        <h1 className="page-title">{t.createAccount}</h1>
        <p>
          <Link href={`/${params.locale}/tenants`}>{t.tenantLink}</Link>
        </p>
        {step === 0 && (
          <div style={{ display: 'grid', gap: 16 }}>
            <p style={{ margin: 0, fontWeight: 700, textAlign: 'center' }}>{t.chooseRole}</p>
            <div className="role-cards" role="radiogroup" aria-label={t.chooseRole}>
              {[
                { id: 'tenant', icon: 'user', title: t.roleTenant, sub: t.roleTenantSub, extra: t.free },
                {
                  id: 'landlord', icon: 'home', title: t.roleLandlord, sub: t.roleLandlordSub,
                  extra: t.freeForever,
                },
              ].map((r) => (
                <button key={r.id} type="button" role="radio" aria-checked={role === r.id} className={`role-card${role === r.id ? ' selected' : ''}`} onClick={() => setRole(r.id)}>
                  <span className="role-icon" aria-hidden="true"><Icon name={r.icon} /></span>
                  <span style={{ display: 'grid' }}>
                    <strong>{r.title}</strong>
                    {r.sub && <span className="muted" style={{ fontSize: '0.88rem' }}>{r.sub}</span>}
                    {r.extra && <span className="muted" style={{ fontSize: '0.88rem' }}>{r.extra}</span>}
                  </span>
                </button>
              ))}
            </div>
            <button className="btn" type="button" onClick={chooseRole}>{t.continueBtn}</button>
            <p style={{ textAlign: 'center', margin: 0 }}>{t.haveAccount} <Link href={`/${params.locale}/signin`} style={{ fontWeight: 800 }}>{t.signIn}</Link></p>
          </div>
        )}
        {step === 1 && (
          <form className="card" onSubmit={(e) => { e.preventDefault(); next(); }}>
            <div className="card-body" style={{ display: 'grid', gap: 14 }}>
              <h2 style={{ margin: 0 }}>{t.stepIdentity}</h2>
              <div className="field"><label>{t.fullName}</label>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="field"><label>{t.username}</label>
                <input className="input" value={username} onChange={(e) => setUsername(e.target.value)} required />
              </div>
              <div className="field"><label>{t.password}</label>
                <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <div className="field"><label>{t.phoneNumber}</label>
                <input className="input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+509 ____ ____" required />
              </div>
              <div className="field"><label>{t.email}</label>
                <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <input type="checkbox" checked={ageConfirmed} onChange={(e) => setAgeConfirmed(e.target.checked)} required style={{ marginTop: 3 }} />
                <span>{t.ageConfirm14}</span>
              </label>
              <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <input type="checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} required style={{ marginTop: 3 }} />
                <span>{t.termsAgree} <Link href={`/${params.locale}/terms`}>{t.terms}</Link> · <Link href={`/${params.locale}/privacy`}>{t.privacy}</Link></span>
              </label>
              <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <input type="checkbox" checked={notifyConsent} onChange={(e) => setNotifyConsent(e.target.checked)} style={{ marginTop: 3 }} />
                <span>{t.notifyConsentLabel}<br /><span className="muted" style={{ fontSize: '0.88rem' }}>{t.notifyConsentHelp}</span></span>
              </label>
              {error && <p style={{ color: '#dc2626' }}>{error}</p>}
              <button className="btn" type="submit">{t.location} →</button>
            </div>
          </form>
        )}
        {step === 2 && (
          <form className="card" onSubmit={submit}>
            <div className="card-body" style={{ display: 'grid', gap: 14 }}>
              <h2 style={{ margin: 0 }}>{t.stepLocation}</h2>
              <button className="btn btn-secondary" type="button" onClick={detect} disabled={locating}>
                {locating ? t.locating : <><Icon name="pin" /> {t.detectLocation}</>}
              </button>
              {detected && <p>{t.detectedLocation} <strong>{detected}</strong></p>}
              <p className="muted" style={{ margin: 0 }}>{t.manualLocation}</p>
              <div className="field"><label>{t.department}</label>
                <select className="input" value={department} onChange={(e) => setDepartment(e.target.value)}>
                  {DEPARTMENTS.map((d) => (
                    <option key={d.id} value={d.id}>{departmentName(d.id, params.locale)}</option>
                  ))}
                </select>
              </div>
              <div className="field"><label>{t.commune}</label>
                <select className="input" value={commune} onChange={(e) => setCommune(e.target.value)} required>
                  <option value="">{t.commune}</option>
                  {communes.map((c) => (
                    <option key={c} value={c}>{communeName(c, params.locale)}</option>
                  ))}
                </select>
              </div>
              {error && <p style={{ color: '#dc2626' }}>{error}</p>}
              <button className="btn" type="submit">{t.createAccountBtn}</button>
              <button className="btn btn-secondary" type="button" onClick={() => setStep(1)}>← {t.back}</button>
            </div>
          </form>
        )}
        {step === 4 && (
          <div className="card">
            <div className="card-body" style={{ display: 'grid', gap: 14 }}>
              <h2 style={{ margin: 0 }}><Icon name="sparkles" /> {t.accountCreated}</h2>
              <p style={{ margin: 0 }}>{t.freeForever}</p>
              {role === 'advertiser'
                ? <Link className="btn" href={`/${params.locale}/account`}>{t.tabAccount}</Link>
                : <Link className="btn" href={`/${params.locale}/list`}>{t.postHome}</Link>}
              <Link href={`/${params.locale}/account`}>{t.tabAccount} ›</Link>
            </div>
          </div>
        )}
      </main>
      <TabBar locale={params.locale} browse={t.browse} favorites={t.favorites} explore={t.explore} account={t.account} />
    </>
  );
}
