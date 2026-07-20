// This file intentionally redirects to the real landing page.
// The real landing is rendered by Auth/Welcome.tsx via the '/' route.
export default function Welcome() {
    if (typeof window !== 'undefined') {
        window.location.href = '/';
    }
    return null;
}
