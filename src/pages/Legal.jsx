import { ownerEmail } from '../../shared/config'

const policies = {
  privacy: ['Privacy Policy',
    ['What we collect', 'HSB Accounting & Advisory uses your email, account identifier and any profile details you share when signing in. We receive the files you submit in the client portal, the information you provide when booking a call and the messages you send us. Hosting providers may process technical information such as browser, IP address and request logs.'],
    ['How we use it', 'We use these details to respond to inquiries, schedule appointments, manage accounts and exchange records and reports with clients. Client files are separate from public portfolio projects. Only send documents you have permission to share.'],
    ['Service providers', 'Google Firebase handles account access. Vercel hosts this website and stores uploaded files. Calendly handles bookings when you open the scheduler. WhatsApp and your email provider handle the messages you choose to send. Providers may process data outside your country.'],
    ['Retention and requests', 'We keep records as needed to deliver our services and meet recordkeeping obligations. You can remove your own uploads from the portal. To request access, correction, account deletion or removal of a published item, email us. We may need to confirm your identity.']],
  terms: ['Terms of Service',
    ['Using the site', 'This website explains HSB’s services and provides examples of accounting work. Examples are for illustration. For advice specific to your business, arrange a consultation. The terms and fees for any professional engagement are agreed separately.'],
    ['Client accounts', 'Keep your login private and sign out on shared devices. Use the portal only for your own authorized records. Do not submit harmful files or try to access another client’s information. Let us know promptly if you notice an access issue.'],
    ['Portfolio materials', 'View and download published samples for evaluation. Ask for permission before republishing work or using it commercially. Sample figures do not predict the results of an engagement.'],
    ['Appointments', 'Use the confirmation from Calendly to change or cancel a booking. For issues with your account, documents or appointments, contact HSB.']],
  cookies: ['Cookie Policy',
    ['Sign-in and local storage', 'Firebase Authentication uses browser storage to keep you signed in across visits. Sign out when using a shared device. Blocking site storage may prevent the login process from completing.'],
    ['Third-party tools', 'Opening the booking calendar loads Calendly, which may store cookies for scheduling and preferences. Google may use cookies during sign-in. External services such as WhatsApp apply their own policies when you follow a link.'],
    ['Managing your preferences', 'You can clear or block cookies and site data in your browser settings. You can also book a consultation by emailing us directly without loading the calendar.']]
}
export default function Legal({ page }) {
  const [title, ...sections] = policies[page]
  return <article className="max-w-3xl mx-auto px-6 py-20">
    <p className="eyebrow">HSB Accounting & Advisory</p><h1 className="headline my-6">{title}</h1>
    {sections.map(([name, text]) => <section key={name} className="my-8"><h2 className="text-xl font-bold mb-2">{name}</h2><p className="leading-7 text-slate-600">{text}</p></section>)}
    <a className="text-sky-700 underline" href={'mailto:' + ownerEmail}>{ownerEmail}</a>
  </article>
}
