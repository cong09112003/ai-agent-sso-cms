import { useEffect, useState } from 'react';

// Keep in sync with the `mobile` mixin in assets/scss/mixins.scss
const MOBILE_QUERY = '(max-width: 767.98px)';

const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(() => !!window.matchMedia?.(MOBILE_QUERY).matches);

    useEffect(() => {
        const media = window.matchMedia?.(MOBILE_QUERY);
        if (!media) return;
        const onChange = () => setIsMobile(media.matches);
        onChange();
        media.addEventListener('change', onChange);
        return () => media.removeEventListener('change', onChange);
    }, []);

    return isMobile;
};

export default useIsMobile;
