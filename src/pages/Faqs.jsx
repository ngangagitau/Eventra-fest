import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import SupportNav from '../components/SupportNav';
import Seo from '../components/Seo';

const faqGroups = [
  {
    title: 'Bookings & Reservations',
    items: [
      {
        q: 'How do I book an Eventra Fest experience?',
        a: 'Open any experience from the Experiences page and submit the booking request form with your name, email, and number of guests. Our team reviews every request and confirms your spot by email.',
      },
      {
        q: 'Is my spot confirmed as soon as I submit the form?',
        a: 'Submitting the form creates a pending booking request. Your spot is officially reserved once our team confirms availability and shares your confirmation details and next steps.',
      },
      {
        q: 'How many guests can I include in one booking?',
        a: 'You can request up to 10 guests per booking directly on the event page. Planning a larger group, corporate retreat, or private buyout? Send us a message on the Contact page and we will put together a custom package.',
      },
      {
        q: 'What does the "spots left" progress bar mean?',
        a: 'It shows current capacity interest for each curated experience. High-demand events can sell out quickly, so we recommend submitting your request early.',
      },
    ],
  },
  {
    title: 'Payments, Changes & Cancellations',
    items: [
      {
        q: 'When and how do I pay for my experience?',
        a: 'No payment is charged when you submit a booking request. After confirming availability, our team sends payment instructions in Kenyan Shillings (KES) — including M-Pesa or bank transfer details — along with any deposit and balance schedule.',
      },
      {
        q: 'Can I modify my guest count or transfer my booking to a friend?',
        a: 'Yes, subject to availability and the timelines in our Booking Policy. Reach out to our team with your booking name and event title as early as possible so we can update your reservation.',
      },
      {
        q: 'What if I need to cancel?',
        a: 'Cancellation terms depend on how close your request is to the event start date and whether venue or supplier costs have already been locked in. See the full breakdown on our Booking Policy page.',
      },
    ],
  },
  {
    title: 'Experiences & Travel',
    items: [
      {
        q: 'What is typically included in the listed price?',
        a: 'Inclusions vary by experience — for example, lodging, transfers, guided excursions, workshops, or group dinners. Each experience detail page highlights what is covered, and your confirmation summary lists the exact itinerary.',
      },
      {
        q: 'Are flights, park fees, and travel insurance included?',
        a: 'Unless explicitly noted on an experience page, personal flights, SGR tickets, park conservation fees for non-residents, and personal travel insurance are arranged separately. We strongly recommend comprehensive travel and medical insurance.',
      },
      {
        q: 'Can I join solo?',
        a: 'Absolutely. Many guests join Eventra Fest experiences on their own to meet fellow travelers, creators, and adventurers from around the world.',
      },
    ],
  },
  {
    title: 'Support & Partnerships',
    items: [
      {
        q: 'How quickly does your team respond to inquiries?',
        a: 'We aim to reply to all booking requests and contact messages within 24 hours.',
      },
      {
        q: 'Do you partner with brands, venues, or creators?',
        a: 'Yes. Select "Partnership" as the topic on our Contact page and tell us what you have in mind.',
      },
    ],
  },
];

export default function Faqs() {
  const { settings } = useAdmin();
  const [openKey, setOpenKey] = useState('0-0');

  const toggle = (key) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqGroups.flatMap((g) =>
      g.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      }))
    ),
  };

  return (
    <div className="page">
      <Seo
        title="Frequently Asked Questions"
        description={`Quick answers about booking requests, payments, travel logistics, and what to expect with ${settings.brandName}.`}
        structuredData={faqJsonLd}
      />
      <section>
        <div className="container support-wrap">
          <div className="section-head">
            <div className="section-label">Support</div>
            <h2>Frequently Asked <span>Questions</span></h2>
            <p className="support-intro">
              Quick answers about booking requests, payments, travel logistics, and what to expect with {settings.brandName}.
            </p>
          </div>

          <SupportNav />

          {faqGroups.map((group, groupIndex) => (
            <div className="faq-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="faq-list">
                {group.items.map((item, itemIndex) => {
                  const key = `${groupIndex}-${itemIndex}`;
                  const isOpen = openKey === key;
                  return (
                    <div className={`faq-item${isOpen ? ' open' : ''}`} key={item.q}>
                      <button
                        type="button"
                        className="faq-question"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${key}`}
                        onClick={() => toggle(key)}
                      >
                        <span>{item.q}</span>
                        <ChevronDown size={18} className="faq-chevron" />
                      </button>
                      {isOpen && (
                        <div className="faq-answer" id={`faq-panel-${key}`}>
                          <p>{item.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="support-cta">
            <h3>Still have a question?</h3>
            <p>Our team is happy to help at {settings.email} or via our contact form.</p>
            <div className="support-cta-actions">
              <Link to="/contact" className="btn-gold">Contact Us →</Link>
              <Link to="/experiences" className="btn-ghost">Explore Experiences</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
