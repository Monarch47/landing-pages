// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Modal.module.css';

interface CardProps {{
    data: Data;
    onSubmit?: (item: string) => void;
}}

export default function Button({{ label, onClick }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(data);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{title}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Selected' : 'Open'}}
            </button>
        </div>
    );
}}
