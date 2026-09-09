export const metadata = {
  title: 'Team',
  description:
    'Meet the founders and engineers behind OneKByte Labs — the team building edge AI video analytics for existing CCTV infrastructure.',
  openGraph: {
    title: 'The Team — OneKByte Labs',
    description:
      'Founders, engineers and operators building the AI brains behind CCTV cameras at OneKByte Labs.',
    images: [{ url: '/team/the-team-image.jpeg', alt: 'The OneKByte Labs team' }],
  },
};

export default function TeamLayout({ children }) {
  return children;
}
