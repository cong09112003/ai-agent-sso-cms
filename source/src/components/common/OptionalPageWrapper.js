import { PageWrapper } from '@components/cms';
import React from 'react';

// renders the page content without PageWrapper when it is embedded in another page (e.g. a company tab)
const OptionalPageWrapper = ({ embedded, children, ...props }) =>
    embedded ? <>{children}</> : <PageWrapper {...props}>{children}</PageWrapper>;

export default OptionalPageWrapper;
