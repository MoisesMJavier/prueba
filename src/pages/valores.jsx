import { Helmet } from 'react-helmet-async';

import { Valores } from 'src/sections/home';

// ----------------------------------------------------------------------

export default function ValoresPage() {
    return (
        <>
            <Helmet>
                <title> GPH</title>
            </Helmet>

            <Valores />
        </>
    );
}