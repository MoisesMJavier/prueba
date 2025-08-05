import { Helmet } from 'react-helmet-async';

import { Terminos } from 'src/sections/home';

// ----------------------------------------------------------------------

export default function TerminosPage() {
    return (
        <>
            <Helmet>
                <title> GPH</title>
            </Helmet>

            <Terminos />
        </>
    );
}
