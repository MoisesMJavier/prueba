import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { CulturaDetalleView } from 'src/sections/cultura/index';

// ----------------------------------------------------------------------

export default function CulturaDetailPage() {
    const params = useParams();

    const { title } = params;
    return (
        <>
            <Helmet>
                <title> Cultura condominal</title>
            </Helmet>

            <CulturaDetalleView title={`${title}`} />
        </>
    );
}
