import { Helmet } from 'react-helmet-async';

import { Servicios } from 'src/sections/home';

// ----------------------------------------------------------------------

export default function SeriviciosPage() {
    return (
        <>
            <Helmet>
                <title> GPH</title>
            </Helmet>

            <Servicios />
        </>
    );
}