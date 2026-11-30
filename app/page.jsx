'use client';

import { useEffect, useRef, useState } from 'react';
import { properties, types } from './properties';

const categories = ['All rentals', 'Industrial', 'Commercial', 'Residential'];
const locations = [
  ['Roorkee', 'Offices, shops and homes'],
  ['Bhagwanpur', 'Warehouses and factories'],
  ['Puhana', 'Godowns and industrial sheds'],
];
const budgets = [15000, 30000, 60000, 100000];
const initialFilters = { area: '', type: '', budget: '', category: 'All rentals' };
const format = new Intl.NumberFormat('en-IN');
const sorters = {
  low: (a, b) => a.rent - b.rent,
  high: (a, b) => b.rent - a.rent,
  size: (a, b) => b.size - a.size,
};
const rent = (property) => `₹${format.format(property.rent)}`;
const whatsappUrl = (message) => `https://wa.me/918650000745?text=${encodeURIComponent(message)}`;

function interest(property) {
  return property
    ? `Hello Rental Solutions, I saw the sample listing for ${property.title} in ${property.area}. Do you have a similar space available?`
    : 'Hello Rental Solutions, I am looking for a rental property in Roorkee or nearby.';
}

function WhatsApp({ property, className, label = 'WhatsApp' }) {
  return <a className={className} href={whatsappUrl(interest(property))} target="_blank" rel="noopener noreferrer">{label}</a>;
}

function Brand() {
  return <a href="#" className="brand"><span className="mark" aria-hidden="true">▤</span><span>Rental Solutions<small>ROORKEE, UTTARAKHAND</small></span></a>;
}

function PropertyCard({ property }) {
  const href = `#property/${property.id}`;
  return (
    <article className="card">
      <a className="card-photo" href={href} aria-label={`View ${property.title}`}>
        <img loading="lazy" src={`/${property.image}.webp`} alt="" />
        <span className="tag">{property.type}</span>
      </a>
      <div className="card-body">
        <p className="loc">{property.area}, Uttarakhand</p>
        <h3><a href={href}>{property.title}</a></h3>
        <p className="facts">{format.format(property.size)} sq ft · {property.amenities[0]}</p>
        <div className="card-bottom">
          <p className="rent">{rent(property)} <small>/ month</small></p>
          <a className="button" href={href} aria-label={`View details for ${property.title}`}>View details</a>
        </div>
      </div>
    </article>
  );
}

function EnquiryForm({ property }) {
  const [draftUrl, setDraftUrl] = useState('');
  const sendLink = useRef(null);
  useEffect(() => {
    if (draftUrl) sendLink.current.focus();
  }, [draftUrl]);

  function prepareMessage(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.trim();
    const message = form.elements.message.value.trim();
    const invalidField = !name ? form.elements.name : !message ? form.elements.message
      : !/^\+?[0-9 ()-]+$/.test(phone) || phone.replace(/\D/g, '').length < 10 ? form.elements.phone : null;
    if (invalidField) {
      invalidField.setCustomValidity('Please fill in this field with valid details.');
      invalidField.reportValidity();
      return;
    }
    setDraftUrl(whatsappUrl(`${message}\n\nName: ${name}\nPhone: ${phone}`));
  }

  return (
    <div className="dialog-body">
      <div className="kicker">RENTAL SOLUTIONS</div>
      <h2 id="enquiry-title">Make an enquiry</h2>
      <p>{property ? `Ask about a space like ${property.title}.` : 'Tell us what kind of rental space you need.'}</p>
      <form id="enquiry-form" onSubmit={prepareMessage} onInput={(event) => {
        event.target.setCustomValidity('');
        setDraftUrl('');
      }}>
        <label>Your name<input name="name" autoComplete="name" required maxLength={80} /></label>
        <label>Phone number<input name="phone" autoComplete="tel" type="tel" required minLength={10} maxLength={20} /></label>
        <label>What are you looking for?<textarea name="message" rows={3} required maxLength={500} defaultValue={property ? interest(property) : ''} /></label>
        <button className="primary">Prepare WhatsApp message</button>
      </form>
      {draftUrl && <div><p>Your message is ready. You can review it in WhatsApp before sending.</p><a ref={sendLink} className="button primary" href={draftUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp</a></div>}
    </div>
  );
}

export default function Home() {
  const [filters, setFilters] = useState(initialFilters);
  const [draft, setDraft] = useState(initialFilters);
  const [sort, setSort] = useState('featured');
  const [selected, setSelected] = useState(null);
  const [enquiry, setEnquiry] = useState(null);
  const detailDialog = useRef(null);
  const enquiryDialog = useRef(null);

  useEffect(() => {
    function syncLocation() {
      const property = properties.find((entry) => location.hash === `#property/${entry.id}`);
      setSelected(property ?? null);
    }
    syncLocation();
    window.addEventListener('hashchange', syncLocation);
    return () => window.removeEventListener('hashchange', syncLocation);
  }, []);

  useEffect(() => {
    const details = detailDialog.current;
    const form = enquiryDialog.current;
    if (enquiry) {
      details.close();
      if (!form.open) form.showModal();
    } else {
      form.close();
      if (selected && !details.open) details.showModal();
      if (!selected) details.close();
    }
  }, [selected, enquiry]);

  const matches = properties.filter((property) =>
    (!filters.area || property.area === filters.area) &&
    (!filters.type || property.type === filters.type) &&
    (!filters.budget || property.rent <= Number(filters.budget)) &&
    (filters.category === 'All rentals' || types[property.type] === filters.category)
  );
  if (sorters[sort]) matches.sort(sorters[sort]);

  function reset() {
    setDraft(initialFilters);
    setFilters(initialFilters);
    setSort('featured');
  }

  function closeDetails() {
    history.replaceState(null, '', '#properties');
    setSelected(null);
  }

  function search(event) {
    event.preventDefault();
    setFilters({ ...draft, category: types[draft.type] ?? 'All rentals' });
    location.hash = 'properties';
  }

  function chooseCategory(category) {
    setDraft({ ...draft, type: '' });
    setFilters({ ...filters, type: '', category });
  }

  function chooseArea(area) {
    const next = { ...initialFilters, area };
    setDraft(next);
    setFilters(next);
    setSort('featured');
    location.hash = 'properties';
  }

  function openEnquiry(property = null) {
    setEnquiry({ property });
  }

  return (
    <>
      <header><div className="wrap header"><Brand /><nav aria-label="Main navigation"><a href="#">Home</a><a href="#properties">Properties</a><a href="#areas">Locations</a></nav><button className="outline" onClick={() => openEnquiry()}>Get in touch</button></div></header>
      <main id="home">
        <section className="hero"><div className="wrap hero-inner">
          <div className="eyebrow"><span /> GODOWNS, FACTORIES &amp; RENTALS · ROORKEE</div>
          <h1>Space for your<br />next <em>move.</em></h1>
          <p>From industrial warehouses to places to call home.<br className="desktop" /> Find a rental that fits in Roorkee and nearby.</p>
          <div className="hero-actions"><a className="button gold" href="#properties">Explore rentals</a><button className="glass" onClick={() => openEnquiry()}>Talk to us</button></div>
        </div></section>
        <div className="wrap finder-wrap">
          <form className="finder" onSubmit={search}>
            <label>Location<select value={draft.area} onChange={(event) => setDraft({ ...draft, area: event.target.value })}><option value="">All locations</option>{locations.map(([name]) => <option key={name}>{name}</option>)}</select></label>
            <label>Property type<select value={draft.type} onChange={(event) => setDraft({ ...draft, type: event.target.value })}><option value="">All property types</option>{Object.keys(types).map((type) => <option key={type}>{type}</option>)}</select></label>
            <label>Monthly budget<select value={draft.budget} onChange={(event) => setDraft({ ...draft, budget: event.target.value })}><option value="">Any budget</option>{budgets.map((value) => <option key={value} value={value}>Up to ₹{format.format(value)}</option>)}</select></label>
            <button className="primary">Search properties</button>
          </form>
        </div>
        <section className="wrap listings" id="properties" aria-labelledby="list-title">
          <div className="section-head"><div><div className="kicker">FIND YOUR SPACE</div><h2 id="list-title">Explore rental properties</h2><p>Browse sample spaces by location, property type and monthly rent.</p></div><button className="text-button" onClick={reset}>Reset filters</button></div>
          <div className="results-top">
            <div className="tabs" aria-label="Property category">{categories.map((category) => <button key={category} aria-pressed={filters.category === category} onClick={() => chooseCategory(category)}>{category}</button>)}</div>
            <label className="sort">Sort by<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="low">Rent: low to high</option><option value="high">Rent: high to low</option><option value="size">Largest area</option></select></label>
          </div>
          <p id="count" role="status">{matches.length} sample {matches.length === 1 ? 'listing' : 'listings'}</p>
          <div className="cards">{matches.map((property) => <PropertyCard key={property.id} property={property} />)}{matches.length === 0 && <div className="empty"><h3>No matching properties</h3><p>Try another area or a higher monthly budget.</p><button className="outline" onClick={reset}>Clear filters</button></div>}</div>
        </section>
        <section id="areas" className="areas"><div className="wrap">
          <div className="kicker">LOCAL COVERAGE</div><h2>Explore by location</h2>
          <div className="areas-grid">{locations.map(([location, description]) => <button key={location} onClick={() => chooseArea(location)}><strong>{location}</strong><span>{description}</span></button>)}</div>
        </div></section>
        <section className="wrap help"><div><h2>Have a space in mind?</h2><p>Tell us your preferred location, budget and the space you need.</p></div><div className="help-actions"><button className="gold" onClick={() => openEnquiry()}>Make an enquiry</button><WhatsApp className="button glass" /></div></section>
      </main>
      <footer><div className="wrap foot"><Brand /><address>Sunhera Road, Rishi Nagar, Kashipuri, Roorkee<br /><a href="tel:+918650000745">+91 86500 00745</a></address><p>Website demo · Properties, photos and rents are illustrative.</p></div></footer>
      <WhatsApp className="float button" label="Chat on WhatsApp" />

      <dialog ref={detailDialog} aria-labelledby="detail-title" onCancel={(event) => { event.preventDefault(); closeDetails(); }}>
        {selected && <>
          <button className="close" aria-label="Close property details" onClick={closeDetails}>×</button>
          <div className="detail-photo"><img src={`/${selected.image}.webp`} alt={`Illustrative photo for ${selected.title}`} /></div>
          <div className="dialog-body">
            <div className="kicker">{selected.type.toUpperCase()} · {selected.area.toUpperCase()}</div>
            <h2 id="detail-title">{selected.title}</h2><p className="rent">{rent(selected)} <small>/ month</small> · {format.format(selected.size)} sq ft</p>
            <p>{selected.description}</p><ul className="amenities">{selected.amenities.map((item) => <li key={item}>{item}</li>)}</ul>
            <p className="demo-note">Sample listing. Photo, size and rent are illustrative.</p>
            <div className="detail-actions"><button className="primary" onClick={() => openEnquiry(selected)}>Enquire about this space</button><WhatsApp property={selected} className="button whatsapp" /></div>
          </div>
        </>}
      </dialog>
      <dialog ref={enquiryDialog} aria-labelledby="enquiry-title" onCancel={(event) => { event.preventDefault(); setEnquiry(null); }}>
        {enquiry && <><button className="close" aria-label="Close enquiry" onClick={() => setEnquiry(null)}>×</button><EnquiryForm property={enquiry.property} /></>}
      </dialog>
    </>
  );
}
