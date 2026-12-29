import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useSEO } from '@/hooks/useSEO';
import { useEffect, useRef, useState } from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { mediaUrl } from '@/lib/media';
import { useFormSubmit } from '@/hooks/useFormSubmit';
import { Honeypot, FormError } from '@/components/FormParts';
import VideoPlayer from '@/components/VideoPlayer';
import { SHOW_RECORDING_NOTICE, RECORDING_TEXT } from '@/lib/siteFlags';

// Set to false until music licensing for online use is confirmed.
const SHOW_ORCHESTRA_VIDEO = true;

/** The ?type= value from the Home buttons (the older ?interest= is still read). An unknown value is ignored. */
function interestFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const value = params.get('type') ?? params.get('interest') ?? '';
  return value === 'concert' || value === 'concert-ensemble' || value === 'chamber-concert' ? value : '';
}

function ConcertVideo({ t }: { t: (en: string, nl: string) => string }) {
  return (
    <VideoPlayer
      preload="none"
      src={mediaUrl('videos/iou-video.mp4')}
      poster={mediaUrl('images/iou-video-poster.jpg')}
      label={t('Video: the orchestra performing in concert', 'Video: het orkest tijdens een concert')}
      playLabel={t('Play concert video', 'Speel de concertvideo af')}
    />
  );
}

export default function SchoolConcerts() {
  const { t } = useLanguage();
  const revealRef = useScrollReveal();
  const [form, setForm] = useState({ name: '', school: '', role: '', email: '', phone: '', dates: '', interest: interestFromUrl(), message: '', newsletter: false });
  const { sending, failed, submitted, submit } = useFormSubmit('school-concert');
  useSEO({
    title: 'Bring Music to Your School | Internationaal Orkest Utrecht',
    titleNl: 'Breng muziek naar uw school | Internationaal Orkest Utrecht',
    description: 'Free, interactive school concerts with Internationaal Orkest Utrecht. Children hear live music, then try instruments or sing together. Ask about a concert for your school.',
    descriptionNl: 'Gratis, interactieve schoolconcerten van Internationaal Orkest Utrecht. Kinderen beleven live muziek en proberen daarna instrumenten uit of zingen samen. Vraag een concert aan voor uw school.',
    path: '/school-concerts',
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => submit(e, { ...form });

  // A link such as /school-concerts?type=concert#booking lands on the form. The short delay lets ScrollToTop run first.
  const formSectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.location.hash !== '#booking') return;
    const timer = window.setTimeout(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      formSectionRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }, 100);
    return () => window.clearTimeout(timer);
  }, []);

  const steps = [
    { title: t('Hear live music', 'Live muziek beleven'), desc: t('Our orchestra, together with local choirs, performs for your students. Children experience live instrumental and vocal music.', 'Ons orkest treedt op voor uw leerlingen, samen met lokale koren. Kinderen beleven live instrumentale muziek en zang.') },
    { title: t('Try it themselves', 'Zelf proberen'), desc: t('After the concert, children try instruments or sing together at their school, guided by our musicians and singers.', 'Na het concert proberen kinderen op hun school instrumenten uit of zingen ze samen, begeleid door onze musici en zangers.') },
    { title: t('Keep making music', 'Samen muziek blijven maken'), desc: t('With the concert and ensemble option, we work with your school to set up a local Nederland in Harmonie (The Netherlands in Harmony) ensemble. Children can continue playing or singing together, free of charge.', 'Kiest u voor een concert en ensemble? Dan werken we samen met uw school aan het opzetten van een lokaal ensemble van Nederland in Harmonie (The Netherlands in Harmony). Kinderen kunnen daar gratis blijven spelen of zingen.') },
  ];

  const options = [
    { title: t('School concert', 'Schoolconcert'), desc: t('A concert on its own. A good fit if your school already has a music programme, such as MuziekRoute.', 'Een concert zonder vervolgensemble. Geschikt voor scholen die al een muziekprogramma hebben, zoals MuziekRoute.') },
    { title: t('School concert and local ensemble', 'Schoolconcert en lokaal ensemble'), desc: t('A concert followed by working with IOU to set up a free local ensemble where interested students can keep making music.', 'Een concert, gevolgd door het samen met IOU opzetten van een gratis lokaal ensemble. Zo kunnen geïnteresseerde leerlingen samen muziek blijven maken.') },
    { title: t('A smaller group', 'Een kleinere groep'), desc: t('A few of our musicians can also visit your school for a smaller concert.', 'Een paar van onze muzikanten kunnen ook uw school bezoeken voor een kleiner concert.') },
  ];

  const interestOptions = [
    { value: 'concert', label: t('A school concert', 'Een schoolconcert') },
    { value: 'concert-ensemble', label: t('A school concert and local ensemble', 'Een schoolconcert en lokaal ensemble') },
    { value: 'chamber-concert', label: t('A smaller chamber concert', 'Een kleiner kamerconcert') },
  ];

  return (
    <div className="min-h-screen pt-[72px] xl:pt-20">
      {/* Hero */}
      {/* Same treatment as Youth Ensembles: the photo runs to the hero's edges and fades into the green. */}
      <section className="relative overflow-hidden bg-[oklch(0.22_0.05_195)] lg:flex lg:min-h-[660px] lg:items-center">
        <div className="relative h-[400px] overflow-hidden sm:h-[480px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[54%] lg:max-w-[1156px]">
          <img
            src={mediaUrl('images/iou-bass-player.webp')}
            alt={t('A double bass player stands beside his instrument in a hall with tall windows.', 'Een contrabassist staat naast zijn instrument in een zaal met hoge ramen.')}
            width={1333}
            height={2000}
            fetchPriority="high"
            className="absolute left-[-5%] top-0 h-full w-[128%] max-w-none object-cover object-[50%_7%] sm:left-0 sm:w-full lg:left-[15%] lg:w-[108%] lg:object-[50%_4%]"
          />
          {/* Mirrored copy that continues the blurred wall past the photo's left edge, so the desktop fade can start farther out. */}
          <img
            src={mediaUrl('images/iou-bass-player.webp')}
            alt=""
            aria-hidden="true"
            className="absolute left-[-93%] top-0 hidden h-full w-[108.1%] max-w-none -scale-x-100 object-cover object-[50%_4%] lg:block"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-px h-1/2 bg-[linear-gradient(to_bottom,oklch(0.22_0.05_195/0),oklch(0.22_0.05_195/0.75)_60%,oklch(0.22_0.05_195))] lg:inset-y-0 lg:-left-px lg:right-0 lg:h-auto lg:bg-[linear-gradient(to_right,oklch(0.22_0.05_195),oklch(0.22_0.05_195/0.9)_6%,oklch(0.22_0.05_195/0.66)_15%,oklch(0.22_0.05_195/0.28)_25%,oklch(0.22_0.05_195/0)_36%),radial-gradient(ellipse_46%_92%_at_0%_100%,oklch(0.22_0.05_195)_45%,oklch(0.22_0.05_195/0.75)_68%,oklch(0.22_0.05_195/0))]"
          />
        </div>
        <div className="container relative -mt-6 pb-14 lg:mt-0 lg:py-16">
          <div className="max-w-xl lg:max-w-[420px] xl:max-w-[540px]">
            <span aria-hidden="true" className="mb-5 block h-0.5 w-12 bg-[#d19a45]" />
            <h1 className="font-display text-4xl lg:text-5xl xl:text-[56px] font-bold leading-[1.08] text-white text-balance mb-4">
              {t('Bring Music to Your School', 'Breng muziek naar uw school')}
            </h1>
            <p className="text-[15px] text-white/85 mb-4 first-letter:uppercase">
              {t('in partnership with local choirs', 'in samenwerking met lokale koren')}
            </p>
            <p className="hidden md:block text-white/90 text-lg leading-relaxed mb-4">
              {t(
                'Subsidised, interactive concerts bring live orchestral music and singing to your school. Children hear the musicians perform, then try instruments or sing together.',
                'Interactieve concerten, met steun van fondsen, brengen orkestmuziek en zang naar uw school. Kinderen luisteren naar de musici en proberen daarna zelf instrumenten uit of zingen samen.'
              )}
            </p>
            <p className="md:hidden text-white/90 text-lg leading-relaxed mb-4">
              {t(
                'Subsidised school concerts where children hear live music, try instruments and sing together.',
                'Schoolconcerten met steun van fondsen, waarbij kinderen live muziek beleven, instrumenten uitproberen en samen zingen.'
              )}
            </p>
            <p className="text-white/90 text-lg leading-relaxed font-medium mb-8">
              {t(
                'Free for every child. Made possible by donations, grants, and other funds.',
                'Gratis voor elk kind. Mogelijk gemaakt door donaties, bijdragen van fondsen en andere middelen.'
              )}
            </p>
            <a href="#booking" className="btn-gold">
              {t('Ask about a school concert', 'Vraag een schoolconcert aan')}
            </a>
          </div>
        </div>
      </section>

      {/* Concert video */}
      {SHOW_ORCHESTRA_VIDEO && (
        <section className="pt-16 bg-[oklch(0.98_0.008_80)] overflow-hidden">
          <div className="container">
            <div className="max-w-[720px] mx-auto">
              <span className="section-rule" />
              <h2 className="font-display text-3xl font-bold text-[oklch(0.22_0.01_60)] mb-2">
                {t('Where the Journey Begins', 'Hier begint de muzikale reis')}
              </h2>
              <p className="text-[oklch(0.42_0.01_60)] leading-relaxed mb-6">
                {t(
                  'A live concert can spark a child\'s curiosity. Our school concerts turn that first experience into a chance to try an instrument or sing together.',
                  'Een live concert kan kinderen nieuwsgierig maken naar muziek. Bij onze schoolconcerten blijft het niet bij luisteren: kinderen proberen zelf instrumenten uit of zingen samen.'
                )}
              </p>
              <ConcertVideo t={t} />
            </div>
          </div>
        </section>
      )}

      {/* Journey */}
      <section className="py-16 bg-[oklch(0.98_0.008_80)] overflow-hidden" ref={revealRef}>
        <div className="container">
          {/* Same 720px column as the video section above, so the two read as one sequence. */}
          <div className="max-w-[720px] mx-auto">
          <div className="mb-12 fade-up">
            <span className="section-rule" />
            <h2 className="font-display text-3xl font-bold text-[oklch(0.22_0.01_60)] max-w-lg">
              {t('From Hearing Music to Making It', 'Van luisteren naar zelf muziek maken')}
            </h2>
          </div>
          {/* Annual-report style process: numbered steps with thin rules, no icon boxes */}
          <div className="space-y-0 fade-up" style={{ transitionDelay: '80ms' }}>
            {steps.map((step, i) => (
              <div key={i} className="grid grid-cols-[3rem_1fr] md:grid-cols-[4rem_1fr] gap-x-6 gap-y-2 py-6 border-t border-[oklch(0.88_0.015_195)] items-start">
                <div className="font-display text-3xl font-bold text-[oklch(0.38_0.09_195)] leading-none pt-1">{i + 1}</div>
                <div>
                  <h3 className="font-display font-bold text-xl text-[oklch(0.22_0.01_60)] mb-2">{step.title}</h3>
                  <p className="text-base text-[oklch(0.35_0.01_60)] leading-relaxed max-w-prose">{step.desc}</p>
                </div>
              </div>
            ))}
            <div className="border-t border-[oklch(0.88_0.015_195)]" />
          </div>
          </div>
        </div>
      </section>

      {/* School options */}
      <section className="py-16 bg-[oklch(0.98_0.008_80)] overflow-hidden">
        <div className="container">
          <div className="mb-10">
            <span className="section-rule" />
            <h2 className="font-display text-3xl font-bold text-[oklch(0.22_0.01_60)] max-w-lg mb-2">
              {t('Choose What Fits Your School', 'Kies wat bij uw school past')}
            </h2>
            <p className="text-[oklch(0.42_0.01_60)] leading-relaxed">
              {t('Concerts are free for every child.', 'Concerten zijn gratis voor elk kind.')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0">
            {options.map((option, i) => (
              <div
                key={i}
                className={i === 0 ? 'md:pr-8 lg:pr-10' : 'border-t border-[oklch(0.88_0.015_195)] pt-10 md:border-t-0 md:border-l md:pt-0 md:px-8 lg:px-10'}
              >
                <h3 className="font-display text-xl font-bold text-[oklch(0.22_0.01_60)] mb-2">{option.title}</h3>
                <p className="text-base text-[oklch(0.42_0.01_60)] leading-relaxed max-w-prose">{option.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-base text-[oklch(0.42_0.01_60)] leading-relaxed max-w-2xl mt-10">
            {t(
              'We work with your school, and with local social services where that helps, so an ensemble reaches the children who need it most.',
              'Wij werken samen met uw school en waar dat helpt met lokale maatschappelijke organisaties, zodat een ensemble de kinderen bereikt die het het hardst nodig hebben.'
            )}
          </p>
          {SHOW_RECORDING_NOTICE && (
            <p className="text-base text-[oklch(0.42_0.01_60)] leading-relaxed max-w-2xl mt-4">
              {t(RECORDING_TEXT.en, RECORDING_TEXT.nl)}
            </p>
          )}
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="booking" ref={formSectionRef} className="py-16 bg-[oklch(0.95_0.02_195)]">
        <div className="container max-w-2xl">
          <span className="section-rule" />
          <h2 className="font-display text-3xl font-bold text-[oklch(0.22_0.01_60)] mb-2">
            {t('Tell Us About Your School', 'Vertel ons over uw school')}
          </h2>
          <p className="text-[oklch(0.52_0.015_60)] mb-8">
            {t(
              'Share your school\'s details, preferred dates and the option you are interested in. We will contact you to discuss the next steps. Sending an enquiry does not commit you to a booking.',
              'Laat ons weten om welke school het gaat, wanneer u een concert zou willen en welke optie uw belangstelling heeft. We nemen contact met u op om de mogelijkheden te bespreken. Een aanvraag verplicht u tot niets.'
            )}
          </p>
          {submitted ? (
            <div role="status" className="bg-white rounded-xl p-8 text-center border border-[oklch(0.88_0.015_195)]">
              <CheckCircle size={40} className="text-[oklch(0.38_0.09_195)] mx-auto mb-4" />
              <p className="font-display text-xl font-bold text-[oklch(0.22_0.01_60)]">{t('Thank you. We have received your message and will be in touch.', 'Dank u wel. We hebben uw bericht ontvangen en nemen contact met u op.')}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 border border-[oklch(0.88_0.015_195)] shadow-sm space-y-5">
              {[
                { key: 'name', label: t('Your name', 'Uw naam'), type: 'text', required: true },
                { key: 'school', label: t('School name', 'Naam van de school'), type: 'text', required: true },
                { key: 'role', label: t('Your role', 'Uw functie'), type: 'text', required: false },
                { key: 'email', label: t('Email address', 'E-mailadres'), type: 'email', required: true },
                { key: 'phone', label: t('Phone number', 'Telefoonnummer'), type: 'tel', required: false },
                { key: 'dates', label: t('Preferred dates or term', 'Gewenste datum of periode'), type: 'text', required: false },
              ].map(({ key, label, type, required }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-[oklch(0.22_0.01_60)] mb-1">{label}{required && ' *'}</label>
                  <input
                    type={type}
                    required={required}
                    value={(form as any)[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-[oklch(0.88_0.015_195)] text-sm focus:border-[oklch(0.38_0.09_195)] transition-colors bg-[oklch(0.98_0.008_80)]"
                  />
                </div>
              ))}
              <div>
                <label htmlFor="interest" className="block text-sm font-medium text-[oklch(0.22_0.01_60)] mb-1">{t('I am interested in', 'Ik ben geïnteresseerd in')} *</label>
                <select
                  id="interest"
                  required
                  value={form.interest}
                  onChange={(e) => setForm({ ...form, interest: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-[oklch(0.88_0.015_195)] text-sm focus:border-[oklch(0.38_0.09_195)] transition-colors bg-[oklch(0.98_0.008_80)]"
                >
                  <option value="" disabled>{t('Choose an option', 'Kies een optie')}</option>
                  {interestOptions.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[oklch(0.22_0.01_60)] mb-1">{t('Message', 'Bericht')}</label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-[oklch(0.88_0.015_195)] text-sm focus:border-[oklch(0.38_0.09_195)] transition-colors bg-[oklch(0.98_0.008_80)] resize-none"
                />
                <p className="text-sm text-[oklch(0.52_0.015_60)] mt-1">
                  {t('Include your school\'s town or city and any questions.', 'Vermeld ook de plaats van uw school en eventuele vragen.')}
                </p>
              </div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" checked={form.newsletter} onChange={(e) => setForm({ ...form, newsletter: e.target.checked })} className="mt-0.5 rounded" />
                <span className="text-sm text-[oklch(0.52_0.015_60)]">{t('I would like email updates about IOU concerts and music programmes.', 'Ik ontvang graag per e-mail nieuws over IOU-concerten en muziekprogramma\'s.')}</span>
              </label>
              <FormError show={failed} />
              <button type="submit" disabled={sending} className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed">
                {t('Send enquiry', 'Verstuur aanvraag')}
                <ArrowRight size={16} />
              </button>
              <Honeypot />
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
