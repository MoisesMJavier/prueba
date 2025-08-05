import { Helmet } from 'react-helmet-async';

import { AppComponent } from 'src/sections/home';

// ----------------------------------------------------------------------

export default function AppComponentPage() {
    return (
        <>
            <Helmet>
                <title> GPH</title>
            </Helmet>

            <AppComponent />
        </>
    );
}