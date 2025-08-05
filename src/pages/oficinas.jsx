import { Helmet } from 'react-helmet-async';

import { Oficinas } from 'src/sections/home';

// ----------------------------------------------------------------------

export default function OficinasPage() {
    return (
        <>
            <Helmet>
                <title> GPH</title>
            </Helmet>

            <Oficinas />
        </>
    );
}