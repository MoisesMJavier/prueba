import { Helmet } from 'react-helmet-async';

import { Clasificados } from 'src/sections/home';

// ----------------------------------------------------------------------

export default function ClasificadosPage() {
    return (
        <>
            <Helmet>
                <title> GPH</title>
            </Helmet>

            <Clasificados />
        </>
    );
}