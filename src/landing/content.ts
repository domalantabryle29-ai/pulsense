// All the words and details for the landing page live here, so they are easy to edit.

export const facility = {
  name: 'Bridges of Hope Bulacan',
  phoneDisplay: '0917 144 7094',
  phoneLink: 'tel:+639171447094',
  email: 'bridgesofhopebulacan@gmail.com',
  address: '324 Purok 3, Barangay Piel, Baliwag, Bulacan, Philippines 3006',
}

export const mailtoLink = `mailto:${facility.email}?subject=${encodeURIComponent('PulSense inquiry')}`

// A plain link that opens Google Maps in a new tab. Nothing is loaded from Google until it is clicked.
export const directionsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(facility.address)}`

// Emergency numbers. Check them again before the page goes public.
export const emergency = {
  national: { display: '911', link: 'tel:911' },
  crisis: { name: 'NCMH Crisis Hotline', display: '1553', link: 'tel:1553' },
  crisisMobile: { display: '0917 899 8727', link: 'tel:+639178998727' },
}

export interface Photo {
  src?: string // example: '/photos/entrance.jpg' (put the file in the public/photos folder)
  alt: string // describe what the photo shows, for people who cannot see it
  caption: string
}

// Add real photos here when you have them. Leave src out to show a placeholder.
export const heroPhoto: Photo = {
  alt: 'The front of Bridges of Hope Bulacan',
  caption: 'Photo: front of the facility',
}

export const spacePhotos: Photo[] = [
  { alt: 'The building entrance', caption: 'Building entrance' },
  { alt: 'The reception area', caption: 'Reception area' },
  { alt: 'A common area', caption: 'Common area' },
  { alt: 'The grounds and garden', caption: 'Grounds' },
  { alt: 'The dining area', caption: 'Dining area' },
  { alt: 'An activity area', caption: 'Activity area' },
]

export const faqs = [
  {
    q: 'Do I have to wear it?',
    a: 'No. Joining is voluntary. You can say no, and you can ask to take the wristband off at any time.',
  },
  {
    q: 'Is it comfortable?',
    a: 'It is worn on the wrist like a watch. PulSense is still a student prototype, and comfort is one of the things we are testing, so please tell us if anything bothers you.',
  },
  {
    q: 'Who can see my readings?',
    a: 'Only authorized staff of Bridges of Hope Bulacan can see them, and access is recorded. Family members see information only if the facility approves it.',
  },
  {
    q: 'Does it diagnose me or replace my nurses and doctors?',
    a: 'No. It only supports staff by showing readings and sending alerts. Nurses and doctors still decide what care you need and still take your blood pressure and other checks in the usual way.',
  },
  {
    q: 'What happens if my readings go above the limits?',
    a: 'Staff receive an alert so they can check on you. The limits are set together with the facility, and staff decide what to do.',
  },
  {
    q: 'How do I ask a question?',
    a: 'Call or email us using the details in the Contact section. Please do not include medical details in an email.',
  },
]
