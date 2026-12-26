import { describe, expect, it } from 'vitest';
import { filterDesigns, filterProjects, designs, projects } from '../lib/portfolio-data';
import { contactSchema } from '../lib/contact-schema';
describe('Portfolio project filters', () => {
  it('All Projects includes all twelve supplied sites', () => expect(filterProjects('All Projects')).toHaveLength(12));
  it('category filters only show their category', () => { for (const category of ['Business Websites', 'E-commerce', 'Education', 'Creative Websites']) { expect(filterProjects(category).length).toBeGreaterThan(0); expect(filterProjects(category).every(p => p.category === category)).toBe(true); } });
  it('preserves supplied live project URLs', () => { expect(projects.find(p => p.name === 'Golden Desserts')?.url).toBe('https://goldendesserts.com/'); expect(projects.find(p => p.name === 'Skillzify')?.url).toBe('https://skillzifi.com/'); expect(projects.find(p => p.name === "New York's Best Publisher")?.url).toBe('https://newyorksbestpublisher.com/'); expect(projects.find(p => p.name === 'Peace, Love & War')?.url).toBe('https://rosemarie-nine.vercel.app/'); expect(projects.find(p => p.name === 'LOM')?.url).toBe('https://react.customdev.solutions/prestige-pad-core-main/'); expect(projects.some(p => p.name === 'Funtology Global Institute')).toBe(false); expect(projects.some(p => p.name === 'Allelebiotech')).toBe(false); expect(projects.some(p => p.name === 'Satellites & Our Planet')).toBe(false); });
});
describe('UI/UX design gallery', () => {
  it('includes all supplied website designs', () => expect(designs).toHaveLength(16));
  it('filters designs by category', () => { for (const category of ['Fashion & Beauty', 'E-commerce', 'Business', 'Creative']) { expect(filterDesigns(category).length).toBeGreaterThan(0); expect(filterDesigns(category).every(design => design.category === category)).toBe(true); } });
  it('keeps the supplied design screenshots', () => { expect(designs.every(design => design.image.startsWith('/images/designs/'))).toBe(true); expect(designs.find(design => design.name === 'CAVE')?.image).toBe('/images/designs/cave.jpg'); expect(designs.find(design => design.name === 'Peace, Love & War')?.image).toBe('/images/designs/peace-love-war.jpg'); expect(designs.find(design => design.name === 'Sandra Delice')?.image).toBe('/images/designs/sandra-delice.jpg'); expect(designs.find(design => design.name === 'Aqesthetics')?.image).toBe('/images/designs/aqesthetics.jpg'); });
});
describe('Contact validation', () => {
  it('accepts a project enquiry', () => expect(contactSchema.safeParse({ name: 'A visitor', email: 'visitor@example.com', message: 'I would like to discuss a project.' }).success).toBe(true));
  it('rejects an invalid email', () => expect(contactSchema.safeParse({ name: 'A visitor', email: 'invalid', message: 'A project' }).success).toBe(false));
  it('rejects empty enquiries', () => expect(contactSchema.safeParse({ name: ' ', email: 'visitor@example.com', message: ' ' }).success).toBe(false));
});
