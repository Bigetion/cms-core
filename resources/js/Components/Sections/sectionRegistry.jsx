import HeroSection from './types/HeroSection';
import RichTextSection from './types/RichTextSection';
import ImageTextSection from './types/ImageTextSection';
import FeatureGridSection from './types/FeatureGridSection';
import CtaSection from './types/CtaSection';

export const sectionRegistry = {
    hero: HeroSection,
    'rich-text': RichTextSection,
    'image-text': ImageTextSection,
    'feature-grid': FeatureGridSection,
    cta: CtaSection,
};
