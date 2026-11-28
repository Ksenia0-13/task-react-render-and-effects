import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        setMessage(null);

        const callback = (msg: string) => {
            setMessage(msg);
        };

        subscribe(props.sourceId, callback);

        return () => {
            unsubscribe(props.sourceId, callback);
        };
    }, [props.sourceId]);

    return (
        <div>
            {props.sourceId}: {message ?? '-1'}
        </div>
    );
}
