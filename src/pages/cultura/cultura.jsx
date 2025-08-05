import { Helmet } from 'react-helmet-async';

import { CulturaView } from 'src/sections/cultura/index';

// ----------------------------------------------------------------------

export default function CulturaPage() {
    return (
        <>
            <Helmet>
                <title> Cultura condominal</title>
            </Helmet>

            <CulturaView />
        </>
    );
}
