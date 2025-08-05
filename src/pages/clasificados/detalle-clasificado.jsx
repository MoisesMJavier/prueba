import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { DetalleClasificado } from 'src/sections/home';

// ----------------------------------------------------------------------

export default function DetalleClasificadoPage() {

    const params = useParams();

    const { id } = params;
    return (
        <>
            <Helmet>
                <title> GPH</title>
            </Helmet>

            <DetalleClasificado id={`${id}`} />
        </>
    );
}