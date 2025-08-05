import { Helmet } from 'react-helmet-async';

import { Acerca } from 'src/sections/home';

// ----------------------------------------------------------------------

export default function AcercaPage() {
    return (
        <>
            <Helmet>
                <title> GPH</title>
            </Helmet>

            <Acerca />
        </>
    );
}