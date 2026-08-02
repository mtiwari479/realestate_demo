export interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  priceValue: number;
  beds: number;
  baths: number;
  sqft: string;
  image: string;
  featured?: boolean;
  possession: string;
  rera: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  property: string;
  avatar: string;
}

export const properties: Property[] = [
  { id: 1, title: 'Luxury Apartment — Cantonment', location: 'Cantonment, Trichy', price: '85 Lakhs', priceValue: 85, beds: 3, baths: 2, sqft: '1,850 sqft', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80', featured: true, possession: 'Ready to Move', rera: 'TN/29/Building/0231/2023' },
  { id: 2, title: 'Modern Villa with Garden', location: 'Manakondanpalayam', price: '1.2 Cr', priceValue: 120, beds: 4, baths: 3, sqft: '3,200 sqft', image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80', featured: true, possession: 'Dec 2026', rera: 'TN/29/Building/0198/2023' },
 { id: 3, title: 'Contemporary 2‑BHK', location: 'East Trichy', price: '45 Lakhs', priceValue: 45, beds: 2, baths: 2, sqft: '1,200 sqft', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80', possession: 'Ready to Move', rera: 'TN/29/Building/0276/2024' },
  { id: 4, title: 'Premium Studio Residence', location: 'Central Trichy', price: '32 Lakhs', priceValue: 32, beds: 1, baths: 1, sqft: '650 sqft', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80', possession: 'Ready to Move', rera: 'TN/29/Building/0301/2024' },
 { id: 5, title: 'Spacious Duplex Villa', location: 'Cantonment', price: '1.5 Cr', priceValue: 150, beds: 5, baths: 4, sqft: '4,100 sqft', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80', featured: true, possession: 'Mar 2027', rera: 'TN/29/Building/0182/2023' },
  { id: 6, title: 'Cozy 3‑BHK Residence', location: 'Manakondanpalayam', price: '75 Lakhs', priceValue: 75, beds: 3, baths: 2, sqft: '1,650 sqft', image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1400&q=80', possession: 'Ready to Move', rera: 'TN/29/Building/0254/2024' },
];

export const testimonials: Testimonial[] = [
  { quote: 'MyRefrence helped us find our dream home in just two weeks. Every step, from shortlisting to registration, felt handled with real care.', name: 'Rajesh Kumar', property: 'Apartment, Cantonment', avatar: 'https://images.unsplash.com/photo-1600486913747-55e5470d6f40?auto=format&fit=crop&w=200&q=80' },
  { quote: 'The team answered every legal and compliance question before we asked. We felt secure putting down a six‑figure booking amount.', name: 'Priya Singh', property: 'First‑time Buyer', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80' },
  { quote: 'Site visits were coordinated around our schedule, not theirs. That alone made the entire villa purchase feel effortless.', name: 'Arun Viswanathan', property: 'Villa, Manakondanpalayam', avatar: 'https://images.unsplash.com/photo-1607346256330-dee7af15f7c5?auto=format&fit=crop&w=200&q=80' },
];