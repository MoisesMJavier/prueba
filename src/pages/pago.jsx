import { Helmet } from 'react-helmet-async';

import { Pago } from 'src/sections/home';

// ----------------------------------------------------------------------

export default function PagoPage() {
    return (
        <>
            <Helmet>
                <title> GPH</title>
            </Helmet>

            <Pago />
        </>
    );
}
