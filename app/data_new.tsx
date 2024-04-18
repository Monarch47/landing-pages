// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Card.module.css';

interface ModalProps {{
    content: Data;
    onSubmit?: (input: number) => void;
}}

export default function Card({{ data, onClick }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(content);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{title}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Select'}}
            </button>
        </div>
    );
}}
