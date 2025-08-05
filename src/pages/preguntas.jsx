import { Helmet } from 'react-helmet-async';

import { Preguntas } from 'src/sections/home';

// ----------------------------------------------------------------------

export default function PreguntasPage() {
    return (
        <>
            <Helmet>
                <title> GPH</title>
            </Helmet>

            <Preguntas />
        </>
    );
}
