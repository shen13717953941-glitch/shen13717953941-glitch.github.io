import { useState } from 'react';

const CONTACT_ITEMS = [
  {
    icon: 'mail',
    label: 'EMAIL',
    value: 'hello@portfolio.com',
    href: 'mailto:hello@portfolio.com',
  },
  {
    icon: 'code',
    label: 'GITHUB',
    value: 'github.com/johndoe',
    href: 'https://github.com/johndoe',
  },
  {
    icon: 'chat',
    label: 'WECHAT',
    value: 'JD_DESIGNER_24',
    href: null,
  },
];

export default function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setName('');
      setMessage('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const btnLabel =
    status === 'sending' ? 'TRANSMITTING...' : status === 'sent' ? 'MESSAGE SENT' : 'SEND MESSAGE';

  return (
    <main className="min-h-screen pt-xxl pb-xxl px-margin">
      <div className="max-w-[600px] mx-auto">
        {/* Initials placeholder */}
        <div className="flex justify-center mb-lg">
          <div className="w-24 h-24 flex items-center justify-center border border-outline-variant bg-surface-container-low text-primary font-headline text-[32px] font-bold">
            JD
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-xl">
          <h1 className="font-headline text-headline-lg mb-xs uppercase tracking-tight">
            CONTACT
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant">
            Let's work together
          </p>
        </div>

        {/* Contact rows */}
        <div className="border-t border-outline-variant mb-xl">
          {CONTACT_ITEMS.map(({ icon, label, value, href }) => {
            const Tag = href ? 'a' : 'div';
            const linkProps = href
              ? { href, target: href.startsWith('mailto') ? undefined : '_blank', rel: 'noopener noreferrer' }
              : {};
            return (
              <Tag
                key={label}
                {...linkProps}
                className="group flex items-center justify-between py-md border-b border-outline-variant hover:bg-surface-container-high transition-colors duration-300 px-sm cursor-pointer"
              >
                <div className="flex items-center">
                  <span className="material-symbols-outlined mr-md text-primary group-hover:text-tertiary transition-colors duration-200">
                    {icon}
                  </span>
                  <span className="font-body text-label-caps text-on-surface-variant mr-md tracking-widest uppercase">
                    {label}
                  </span>
                </div>
                <span className="font-mono text-mono-ui text-on-surface group-hover:text-primary transition-colors duration-200">
                  {value}
                </span>
              </Tag>
            );
          })}
        </div>

        {/* Contact form */}
        <section className="mt-xl">
          <h2 className="font-body text-label-caps text-on-surface-variant mb-lg tracking-[0.2em] uppercase">
            INQUIRY FORM
          </h2>
          <form onSubmit={handleSubmit} className="space-y-gutter">
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="YOUR NAME"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant px-md py-md text-on-surface font-body text-body-md placeholder:text-on-surface-variant focus:outline-none focus:border-primary-container transition-colors duration-200"
              />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="MESSAGE"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant px-md py-md text-on-surface font-body text-body-md placeholder:text-on-surface-variant focus:outline-none focus:border-primary-container transition-colors duration-200 resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={status !== 'idle'}
              className={`w-full py-md border font-body text-label-caps tracking-widest transition-all duration-300 active:scale-[0.98] ${
                status === 'sent'
                  ? 'bg-primary-container text-on-primary-container border-primary-container'
                  : 'border-primary-container text-on-primary-container hover:bg-primary-container'
              } disabled:opacity-70 disabled:cursor-not-allowed`}
            >
              {btnLabel}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
