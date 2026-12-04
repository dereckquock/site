import { sectionOgImage } from '@/lib/og-section';

const og = sectionOgImage('now');

export const alt = og.alt;
export const size = og.size;
export const contentType = og.contentType;
export default og.Image;
